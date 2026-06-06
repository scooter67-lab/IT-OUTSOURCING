import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/api-auth";
import { deleteTeamPhoto, saveTeamPhoto } from "@/lib/team-files";

export async function POST(request: Request) {
  const { error } = await requireAdminApi();
  if (error) return error;

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const memberName = formData.get("memberName");
    const oldUrl = formData.get("oldUrl");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Выберите фото" }, { status: 400 });
    }

    if (typeof oldUrl === "string" && oldUrl) {
      await deleteTeamPhoto(oldUrl);
    }

    const url = await saveTeamPhoto(
      file,
      typeof memberName === "string" ? memberName : "member",
    );

    return NextResponse.json({ url, fileName: file.name });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Не удалось загрузить фото";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
