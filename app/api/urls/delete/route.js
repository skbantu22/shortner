import clientPromise from "@/lib/mongodb";
import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";

export async function DELETE(req) {
  const { id } = await req.json();

  const client = await clientPromise;
  const db = client.db("shortener");

  await db.collection("urls").deleteOne({
    _id: new ObjectId(id),
  });

  await db.collection("clicks").deleteMany({
    urlId: new ObjectId(id),
  });

  return NextResponse.json({
    success: true,
  });
}
