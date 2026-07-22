import clientPromise from "@/lib/mongodb";
import { redirect, notFound } from "next/navigation";
import { headers } from "next/headers";

export default async function Page({ params }) {
  const { shortCode } = await params;

  const client = await clientPromise;
  const db = client.db("shortener");

  const data = await db.collection("urls").findOne({
    shortCode: shortCode,
  });

  if (!data) {
    notFound();
  }

  // Click count increase
  await db.collection("urls").updateOne(
    { _id: data._id },
    {
      $inc: {
        clicks: 1,
      },
    }
  );

  // Get visitor information
  const headersList = await headers();

  const userAgent = headersList.get("user-agent") || "unknown";
  const referrer = headersList.get("referer") || "direct";
  const ip =
    headersList.get("x-forwarded-for") ||
    headersList.get("x-real-ip") ||
    "unknown";

  // Analytics save
  await db.collection("clicks").insertOne({
    urlId: data._id,
    ip: ip,
    userAgent: userAgent,
    referrer: referrer,
    createdAt: new Date(),
  });

  redirect(data.originalUrl);
}
