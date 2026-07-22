import clientPromise from "@/lib/mongodb";
import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";

export async function DELETE(req) {
  try {
    const { id } = await req.json();

    console.log("DELETE ID:", id);

    const client = await clientPromise;
    const db = client.db("shortener");

    const urlResult = await db.collection("urls").deleteOne({
      _id: new ObjectId(id),
    });

    const clickResult = await db.collection("clicks").deleteMany({
      urlId: new ObjectId(id),
    });

    console.log("URL DELETE:", urlResult);
    console.log("CLICK DELETE:", clickResult);

    return NextResponse.json({
      success: true,
      urlDeleted: urlResult.deletedCount,
      clicksDeleted: clickResult.deletedCount,
    });

  } catch (error) {
    console.error("DELETE ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    );
  }
}