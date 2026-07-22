import clientPromise from "@/lib/mongodb";
import DashboardActions from "./DashboardActions";

export const dynamic = "force-dynamic";
export const revalidate = 0;


export default async function Dashboard() {

  const client = await clientPromise;
  const db = client.db("shortener");


  // ============================
  // VPS DEBUG
  // ============================

  console.log("========== DATABASE DEBUG ==========");

  console.log(
    "DATABASE NAME:",
    db.databaseName
  );


  const collections = await db
    .listCollections()
    .toArray();


  console.log(
    "COLLECTIONS:",
    collections.map(
      (c) => c.name
    )
  );


  const urlCount = await db
    .collection("urls")
    .countDocuments();


  const clickCount = await db
    .collection("clicks")
    .countDocuments();


  console.log(
    "URL COUNT:",
    urlCount
  );


  console.log(
    "CLICK COUNT:",
    clickCount
  );


  const sampleUrls = await db
    .collection("urls")
    .find({})
    .limit(3)
    .toArray();


  console.log(
    "SAMPLE URLS:",
    sampleUrls
  );


  console.log(
    "==================================="
  );



  // ============================
  // DATA LOAD
  // ============================


  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL ||
    "https://rrshotly.com";



  const urls = await db
    .collection("urls")
    .find({})
    .sort({
      createdAt: -1
    })
    .toArray();



  const clicks = await db
    .collection("clicks")
    .find({})
    .sort({
      createdAt: -1
    })
    .limit(20)
    .toArray();



  console.log(
    "FINAL URL LENGTH:",
    urls.length
  );


  console.log(
    "FINAL CLICK LENGTH:",
    clicks.length
  );



  const totalClicks = urls.reduce(
    (total, url) =>
      total + (url.clicks || 0),
    0
  );



  return (
    <main className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-6xl mx-auto">


        <h1 className="text-4xl font-bold mb-8">
          📊 URL Shortener Dashboard
        </h1>


        <div className="grid md:grid-cols-3 gap-6 mb-8">


          <div className="bg-white rounded-2xl shadow p-6">
            <p className="text-gray-500">
              Total Links
            </p>

            <h2 className="text-4xl font-bold">
              {urls.length}
            </h2>
          </div>



          <div className="bg-white rounded-2xl shadow p-6">
            <p className="text-gray-500">
              Total Clicks
            </p>

            <h2 className="text-4xl font-bold">
              {totalClicks}
            </h2>
          </div>



          <div className="bg-white rounded-2xl shadow p-6">

            <p className="text-gray-500">
              Visitors
            </p>

            <h2 className="text-4xl font-bold">
              {clicks.length}
            </h2>

          </div>


        </div>



        <section className="bg-white rounded-2xl shadow p-6">


          <h2 className="text-2xl font-bold mb-6">
            🔗 Your Short Links
          </h2>



          {urls.map((url)=>(

            <div
              key={url._id.toString()}
              className="border rounded-xl p-5 mb-4"
            >

              <div className="flex flex-col md:flex-row justify-between gap-5">


                <div>


                  <p>
                    <b>Short Code:</b>{" "}
                    {url.shortCode}
                  </p>


                  <a
                    href={`${baseUrl}/${url.shortCode}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline break-all"
                  >
                    {baseUrl}/{url.shortCode}
                  </a>


                  <p className="break-all mt-3">

                    <b>
                      Original:
                    </b>

                    <br />

                    {url.originalUrl}

                  </p>


                  <p className="mt-2">

                    👆 Clicks:
                    {" "}
                    <b>
                      {url.clicks || 0}
                    </b>

                  </p>


                  <p className="text-sm text-gray-500">

                    Created:
                    {" "}

                    {new Date(
                      url.createdAt
                    ).toLocaleString()}

                  </p>


                </div>


                <div>

                  <DashboardActions
                    id={url._id.toString()}
                  />

                </div>


              </div>

            </div>

          ))}


        </section>



        <section className="bg-white rounded-2xl shadow p-6 mt-8">


          <h2 className="text-2xl font-bold mb-6">
            👥 Recent Click Activity
          </h2>


          {clicks.map((click)=>(

            <div
              key={click._id.toString()}
              className="border-b py-4"
            >

              <p>
                🌐 IP: {click.ip || "Unknown"}
              </p>


              <p>
                💻 Browser: {click.userAgent || "Unknown"}
              </p>


              <p>
                🔗 Referrer: {click.referrer || "Direct"}
              </p>


              <p className="text-gray-500 text-sm">

                🕒{" "}

                {new Date(
                  click.createdAt
                ).toLocaleString()}

              </p>


            </div>

          ))}


        </section>


      </div>

    </main>
  );
}
