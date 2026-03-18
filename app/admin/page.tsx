"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase";

interface PendingUser {
  id: string;
  full_name: string;
  roll_number: string;
  college_id: string;
  id_card_url: string;
  is_verified: boolean;
  created_at: string;
}

export default function AdminPage() {
  const supabase = createClient();
  const [users, setUsers] = useState<PendingUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const fetchUsers = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("profiles")
      .select("*")
      .order("created_at", { ascending: false });
    setUsers(data || []);
    setLoading(false);
  };

  useEffect(() => { fetchUsers(); }, []);

  const getImageUrl = (path: string) => {
    const { data } = supabase.storage.from("id-cards").getPublicUrl(path);
    return data.publicUrl;
  };

  const handleVerify = async (id: string, approve: boolean) => {
    setActionLoading(id);
    await supabase
      .from("profiles")
      .update({ is_verified: approve })
      .eq("id", id);
    await fetchUsers();
    setActionLoading(null);
  };

  const pending = users.filter((u) => !u.is_verified && u.id_card_url);
  const verified = users.filter((u) => u.is_verified);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-green-600 rounded-xl flex items-center justify-center">
              <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                <path d="M3 9.5L12 3l9 6.5V21a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" />
              </svg>
            </div>
            <div>
              <h1 className="font-bold text-gray-800">UniTrade Admin</h1>
              <p className="text-xs text-gray-500">Student Verification Dashboard</p>
            </div>
          </div>
          <div className="flex gap-4 text-sm">
            <div className="text-center">
              <p className="font-bold text-orange-500">{pending.length}</p>
              <p className="text-gray-500 text-xs">Pending</p>
            </div>
            <div className="text-center">
              <p className="font-bold text-green-600">{verified.length}</p>
              <p className="text-gray-500 text-xs">Verified</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8">

        {/* Pending verifications */}
        <h2 className="text-lg font-bold text-gray-800 mb-4">
          ⏳ Pending Verification ({pending.length})
        </h2>

        {loading ? (
          <div className="text-center py-12 text-gray-400">Loading...</div>
        ) : pending.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-200 p-8 text-center text-gray-400 mb-8">
            No pending verifications 🎉
          </div>
        ) : (
          <div className="grid gap-4 mb-8">
            {pending.map((user) => (
              <div key={user.id} className="bg-white rounded-2xl border border-gray-200 p-5 flex items-center gap-5">
                {/* ID Card thumbnail */}
                <img
                  src={getImageUrl(user.id_card_url)}
                  alt="ID Card"
                  onClick={() => setSelectedImage(getImageUrl(user.id_card_url))}
                  className="w-24 h-16 object-cover rounded-lg border border-gray-200 cursor-pointer hover:opacity-80 transition-opacity flex-shrink-0"
                />

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-gray-800">{user.full_name}</p>
                  <p className="text-sm text-gray-500">Roll: {user.roll_number} · College: {user.college_id}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    Joined {new Date(user.created_at).toLocaleDateString("en-IN")}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => handleVerify(user.id, true)}
                    disabled={actionLoading === user.id}
                    className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-bold rounded-xl transition-colors disabled:opacity-50"
                  >
                    ✅ Approve
                  </button>
                  <button
                    onClick={() => handleVerify(user.id, false)}
                    disabled={actionLoading === user.id}
                    className="px-4 py-2 bg-red-100 hover:bg-red-200 text-red-700 text-sm font-bold rounded-xl transition-colors disabled:opacity-50"
                  >
                    ❌ Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Verified users */}
        <h2 className="text-lg font-bold text-gray-800 mb-4">
          ✅ Verified Students ({verified.length})
        </h2>
        <div className="grid gap-3">
          {verified.map((user) => (
            <div key={user.id} className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-4">
              <div className="w-9 h-9 bg-green-100 rounded-full flex items-center justify-center font-bold text-green-700 text-sm flex-shrink-0">
                {user.full_name[0]}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-800 text-sm">{user.full_name}</p>
                <p className="text-xs text-gray-500">{user.roll_number} · {user.college_id}</p>
              </div>
              <span className="text-xs bg-green-100 text-green-700 font-bold px-3 py-1 rounded-full">Verified ✅</span>
              <button
                onClick={() => handleVerify(user.id, false)}
                className="text-xs text-red-400 hover:text-red-600 transition-colors"
              >
                Revoke
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Image lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <img src={selectedImage} alt="ID Card" className="max-w-lg max-h-screen rounded-2xl shadow-2xl" />
          <button className="absolute top-4 right-4 text-white text-2xl font-bold">✕</button>
        </div>
      )}
    </div>
  );
}