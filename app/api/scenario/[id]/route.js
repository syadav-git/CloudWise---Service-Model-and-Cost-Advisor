import { remove } from "../../../../lib/db.js";

export async function DELETE(request, { params }) {
  try {
    const deleteKey = process.env.DELETE_KEY;

    if (!deleteKey) {
      return Response.json(
        { errors: ["Delete key is not configured on the server."] },
        { status: 503 }
      );
    }

    const suppliedKey = request.headers.get("x-delete-key");

    if (!suppliedKey || suppliedKey !== deleteKey) {
      return Response.json(
        { errors: ["Invalid delete key."] },
        { status: 401 }
      );
    }

    const { id } = await params;

    if (!/^[0-9a-f-]{36}$/i.test(id)) {
      return Response.json(
        { errors: ["Invalid scenario ID."] },
        { status: 400 }
      );
    }

    const deleted = await remove(id);

    if (!deleted) {
      return Response.json(
        { errors: ["Scenario not found."] },
        { status: 404 }
      );
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error("Scenario delete error:", error);

    return Response.json(
      { errors: ["Unable to delete scenario. Check server logs."] },
      { status: 500 }
    );
  }
}
