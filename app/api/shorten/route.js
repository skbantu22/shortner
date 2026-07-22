import clientPromise from "@/lib/mongodb";

export async function POST(req) {
  try {
    const { url } = await req.json();

    const client = await clientPromise;
    const db = client.db("shortener"); // আপনার database-এর নাম দিন

    const code = Math.random().toString(36).substring(2, 8);

    await db.collection("urls").insertOne({
      originalUrl: url,
      shortCode: code,
      clicks: 0,
      createdAt: new Date(),
    });

    return Response.json(
      {
shortUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/${code}`

      },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);

    return Response.json(
      { message: error.message },
      { status: 500 }
    );
  }
}
