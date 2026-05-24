"use server";

import { createClient } from "@/utils/supabase/server";

export type SubmitResult =
  | { success: true }
  | { success: false; error: string };

export async function submitEarlyAccess(
  formData: FormData
): Promise<SubmitResult> {
  const email = formData.get("email")?.toString().trim();

  if (!email) {
    return { success: false, error: "请输入邮箱地址" };
  }

  const emailRegex = /^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$/;
  if (!emailRegex.test(email)) {
    return { success: false, error: "邮箱格式不正确" };
  }

  const supabase = await createClient();

  const { error } = await supabase
    .from("early_access_submissions")
    .insert({ email });

  if (error) {
    // 邮箱重复提交
    if (error.code === "23505") {
      return { success: false, error: "该邮箱已申请过早鸟资格" };
    }
    return { success: false, error: "提交失败，请稍后重试" };
  }

  return { success: true };
}
