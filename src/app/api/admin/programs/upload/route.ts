import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/api-auth";
import { deleteProgramFile, saveProgramFile } from "@/lib/program-files";

export async function POST(request: Request) {
  const { error } = await requireAdminApi();
  if (error) return error;

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const programName = formData.get("programName");
    const oldUrl = formData.get("oldUrl");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Выберите файл .exe" }, { status: 400 });
    }

    if (typeof oldUrl === "string" && oldUrl) {
      await deleteProgramFile(oldUrl);
    }

    const url = await saveProgramFile(file, typeof programName === "string" ? programName : "program");

    return NextResponse.json({ url, fileName: file.name });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Не удалось загрузить файл";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
