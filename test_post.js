import "dotenv/config";
import fetch from "node-fetch";
// POST: 新規ユーザー追加

const addUser = async (username) => {

  const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/userTable`;
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "apikey": process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      "Authorization": `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
      "Content-Type": "application/json",
      "prefer": "return=representation"
    },
    body: JSON.stringify({ username })
  });
  const text = await response.text();
  const data =text ? JSON.parse(text) : "データ返却なし";
  console.log("追加結果 成功:", response.ok, "ステータス:",response.status, data);
};
//addUser("高橋風香")
// UPDATE: ユーザー情報の更新

const updateUser = async (id, newUsername) => {

  const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/userTable?id=eq.${id}`;
  const response = await fetch(url, {
    method: "PATCH",
    headers: {
      "apikey": process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      "Authorization": `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
      "Content-Type": "application/json",
      "prefer": "return=representation"
    },
    body: JSON.stringify({ username: newUsername })
  });
   const text = await response.text();
  const data =text ? JSON.parse(text) : "データ返却なし";
  console.log("追加結果 成功:", response.ok, "ステータス:",response.status, data);
};
//updateUser(2, "田中花子")


// DELETE: ユーザー削除

const deleteUser = async (id) => {

  const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/rest/v1/userTable?id=eq.${id}`;
  const response = await fetch(url, {
    method: "DELETE",
    headers: {
      "apikey": process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      "Authorization": `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`
    }
  });
  console.log(`ユーザーID ${id} を削除しました`);
};
deleteUser(3)

