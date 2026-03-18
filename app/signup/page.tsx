"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { COLLEGES, College } from "@/lib/data";
import { createClient } from "@/lib/supabase";

export default function SignUpPage() {
  const router = useRouter();
  const supabase = createClient();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [collegeQuery, setCollegeQuery] = useState("");
  const [collegeOpen, setCollegeOpen] = useState(false);
  const [selectedCollege, setSelectedCollege] = useState<College | null>(null);
  const [form, setForm] = useState({ name: "", email: "", password: "", rollNo: "" });
  const [idCard, setIdCard] = useState<File | null>(null);
  const [idCardPreview, setIdCardPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredColleges = COLLEGES.filter(
    (c) =>
      c.name.toLowerCase().includes(collegeQuery.toLowerCase()) ||
      c.city.toLowerCase().includes(collegeQuery.toLowerCase())
  );

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node))
        setCollegeOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleCollegeSelect = (college: College) => {
    setSelectedCollege(college);
    setCollegeQuery(college.name);
    setCollegeOpen(false);
  };

  const handleIdCardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be less than 5MB.");
      return;
    }
    setIdCard(file);
    setError(null);
    const reader = new FileReader();
    reader.onload = () => setIdCardPreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSignUp = async () => {
    if (!selectedCollege || !idCard) return;
    setLoading(true);
    setError(null);

    try {
      // 1. Create auth user
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: form.email.trim(),
        password: form.password,
        options: {
          data: {
            full_name: form.name.trim(),
            roll_number: form.rollNo.trim(),
            college_id: selectedCollege.id,
          },
        },
      });

      if (authError) throw new Error(authError.message);
      if (!authData.user) throw new Error("Sign-up failed. Please try again.");

      // 2. Upload ID card to Supabase Storage
      const fileExt = idCard.name.split(".").pop();
      const filePath = `id-cards/${authData.user.id}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from("id-cards")
        .upload(filePath, idCard, { upsert: true });

      if (uploadError) throw new Error("ID card upload failed: " + uploadError.message);

      // 3. Insert profile row
      const { error: profileError } = await supabase.from("profiles").insert({
        id: authData.user.id,
        full_name: form.name.trim(),
        roll_number: form.rollNo.trim(),
        college_id: selectedCollege.id,
        id_card_url: filePath,
        is_verified: false,
      });

      if (profileError && profileError.code !== "23503") {
        throw new Error(profileError.message);
      }

      setSuccess(true);
      if (authData.session) {
        setTimeout(() => router.push("/"), 1500);
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const Logo = () => (
    <Link href="/" className="flex items-center gap-2 justify-center mb-8">
      <div className="w-9 h-9 bg-green-600 rounded-xl flex items-center justify-center">
        <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
          <path d="M3 9.5L12 3l9 6.5V21a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
          <path d="M9 22V12h6v10" fill="rgba(255,255,255,0.45)" />
        </svg>
      </div>
      <span className="font-display font-bold text-xl">
        <span className="text-green-700">Uni</span>
        <span className="text-gray-800">Trade</span>
      </span>
    </Link>
  );

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-10 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
              <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h2 className="font-display text-2xl font-bold text-gray-800 mb-2">Account Created! 🎉</h2>
          <p className="text-gray-500 text-sm mb-2">
            Your ID card has been submitted for verification.
          </p>
          <p className="text-gray-400 text-xs">
            You can browse and list items while we verify your student ID. You'll get a ✅ Verified badge once approved.
          </p>
          <Link href="/login" className="mt-6 inline-block px-6 py-3 bg-green-600 text-white rounded-xl font-bold text-sm hover:bg-green-700 transition-colors">
            Go to Login →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <Logo />
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">

          {/* Step indicator */}
          <div className="flex items-center gap-2 mb-8">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2 flex-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 transition-colors ${step >= s ? "bg-green-600 text-white" : "bg-gray-100 text-gray-400"}`}>
                  {step > s ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  ) : s}
                </div>
                <span className={`text-xs font-medium hidden sm:block ${step >= s ? "text-green-700" : "text-gray-400"}`}>
                  {s === 1 ? "College" : s === 2 ? "Details" : "Verify ID"}
                </span>
                {s < 3 && <div className={`flex-1 h-0.5 ${step > s ? "bg-green-400" : "bg-gray-200"}`} />}
              </div>
            ))}
          </div>

          {/* ── Step 1: College picker ── */}
          {step === 1 && (
            <>
              <h1 className="font-display text-2xl font-bold text-gray-800 mb-1">Find your college</h1>
              <p className="text-gray-500 text-sm mb-6">UniTrade shows you listings only from your college campus.</p>

              <div ref={dropdownRef} className="relative mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">College Name</label>
                <div className="relative">
                  <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-green-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path d="M12 3L3 9v12h6v-6h6v6h6V9L12 3z" />
                  </svg>
                  <input
                    type="text"
                    value={collegeQuery}
                    onChange={(e) => { setCollegeQuery(e.target.value); setSelectedCollege(null); setCollegeOpen(true); }}
                    onFocus={() => setCollegeOpen(true)}
                    placeholder="Search college name or city..."
                    className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl text-sm outline-none focus:border-green-500 focus:ring-4 focus:ring-green-50 transition-all"
                  />
                  {selectedCollege && (
                    <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-green-500" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                {collegeOpen && !selectedCollege && (
                  <div className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-gray-200 rounded-xl shadow-xl z-50 max-h-56 overflow-y-auto">
                    {filteredColleges.length > 0 ? (
                      filteredColleges.map((c) => (
                        <button key={c.id} onClick={() => handleCollegeSelect(c)}
                          className="w-full text-left px-4 py-2.5 hover:bg-green-50 flex items-center justify-between gap-2 border-b border-gray-100 last:border-0 transition-colors">
                          <div>
                            <p className="text-sm font-semibold text-gray-800">{c.name}</p>
                            <p className="text-xs text-gray-500">{c.city}, {c.state}</p>
                          </div>
                          <svg className="w-4 h-4 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                            <path d="M9 18l6-6-6-6" />
                          </svg>
                        </button>
                      ))
                    ) : (
                      <div className="px-4 py-5 text-center text-sm text-gray-400">No colleges found</div>
                    )}
                  </div>
                )}
              </div>

              {selectedCollege && (
                <div className="flex items-center gap-3 bg-green-50 border border-green-200 rounded-xl px-4 py-3 mb-6">
                  <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24"><path d="M12 3L3 9v12h6v-6h6v6h6V9L12 3z" /></svg>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-green-900">{selectedCollege.name}</p>
                    <p className="text-xs text-green-600">{selectedCollege.city}, {selectedCollege.state}</p>
                  </div>
                </div>
              )}

              <button onClick={() => selectedCollege && setStep(2)} disabled={!selectedCollege}
                className="w-full py-3.5 bg-green-600 hover:bg-green-700 disabled:bg-gray-200 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-colors text-sm">
                Continue →
              </button>
            </>
          )}

          {/* ── Step 2: Account details ── */}
          {step === 2 && (
            <>
              <h1 className="font-display text-2xl font-bold text-gray-800 mb-1">Create your account</h1>
              <p className="text-gray-500 text-sm mb-6">
                Joining as a student of{" "}
                <span className="font-semibold text-green-700">{selectedCollege?.name}</span>
              </p>

              <div className="space-y-4">
                {[
                  { key: "name", label: "Full Name", type: "text", placeholder: "e.g. Rohit Sharma" },
                  { key: "email", label: "College Email", type: "email", placeholder: "yourname@college.edu.in" },
                  { key: "rollNo", label: "Roll Number", type: "text", placeholder: "e.g. 22CE1234" },
                  { key: "password", label: "Password", type: "password", placeholder: "Min. 8 characters" },
                ].map(({ key, label, type, placeholder }) => (
                  <div key={key}>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>
                    <input
                      type={type}
                      value={form[key as keyof typeof form]}
                      onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                      placeholder={placeholder}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl text-sm outline-none focus:border-green-500 focus:ring-4 focus:ring-green-50 transition-all"
                    />
                  </div>
                ))}
              </div>

              {error && (
                <div className="mt-4 flex items-start gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              )}

              <div className="flex gap-3 mt-6">
                <button onClick={() => { setStep(1); setError(null); }}
                  className="px-5 py-3.5 border-2 border-gray-200 text-gray-600 font-bold rounded-xl hover:bg-gray-50 transition-colors text-sm">
                  ← Back
                </button>
                <button
                  onClick={() => {
                    if (!form.name || !form.email || !form.password || !form.rollNo) {
                      setError("Please fill in all fields.");
                      return;
                    }
                    if (form.password.length < 8) {
                      setError("Password must be at least 8 characters.");
                      return;
                    }
                    setError(null);
                    setStep(3);
                  }}
                  className="flex-1 py-3.5 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl transition-colors text-sm">
                  Continue →
                </button>
              </div>
            </>
          )}

          {/* ── Step 3: ID Card Upload ── */}
          {step === 3 && (
            <>
              <h1 className="font-display text-2xl font-bold text-gray-800 mb-1">Verify your student ID</h1>
              <p className="text-gray-500 text-sm mb-6">
                Upload a photo of your college ID card to get a <span className="text-green-600 font-semibold">✅ Verified</span> badge. This builds trust with other students.
              </p>

              {/* Upload area */}
              <div
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${idCard ? "border-green-400 bg-green-50" : "border-gray-300 hover:border-green-400 hover:bg-green-50"}`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleIdCardChange}
                  className="hidden"
                />

                {idCardPreview ? (
                  <div className="space-y-3">
                    <img src={idCardPreview} alt="ID Card Preview" className="max-h-48 mx-auto rounded-lg object-contain shadow" />
                    <p className="text-sm text-green-700 font-semibold">✅ ID card uploaded</p>
                    <p className="text-xs text-gray-400">Click to change</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="w-14 h-14 bg-gray-100 rounded-xl flex items-center justify-center mx-auto">
                      <svg className="w-7 h-7 text-gray-400" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                        <path d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                        <path d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-700">Click to upload your college ID card</p>
                      <p className="text-xs text-gray-400 mt-1">JPG, PNG up to 5MB</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Privacy note */}
              <div className="flex items-start gap-2 mt-4 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3">
                <svg className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <p className="text-xs text-blue-700">Your ID card is only seen by UniTrade admins for verification. It is never shared publicly.</p>
              </div>

              {error && (
                <div className="mt-4 flex items-start gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              )}

              <div className="flex gap-3 mt-6">
                <button onClick={() => { setStep(2); setError(null); }}
                  className="px-5 py-3.5 border-2 border-gray-200 text-gray-600 font-bold rounded-xl hover:bg-gray-50 transition-colors text-sm">
                  ← Back
                </button>
                <button
                  onClick={handleSignUp}
                  disabled={loading || !idCard}
                  className="flex-1 py-3.5 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-colors text-sm flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                      </svg>
                      Creating account…
                    </>
                  ) : "Create Account 🎉"}
                </button>
              </div>
            </>
          )}

          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account?{" "}
            <Link href="/login" className="text-green-600 font-semibold hover:underline">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}