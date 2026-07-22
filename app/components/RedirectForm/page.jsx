"use client";

import { useState } from "react";

export default function RedirectForm() {

  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


  async function handleSubmit(e) {

    e.preventDefault();

    console.log("BUTTON CLICKED");


    if (!url) {
      setError("Please enter a URL");
      return;
    }


    setLoading(true);
    setError("");
    setShortUrl("");


    try {

      const res = await fetch("/api/shorten", {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          url: url
        })

      });


      console.log("API STATUS:", res.status);


      const data = await res.json();


      console.log("API RESPONSE:", data);


      if (!res.ok) {

        throw new Error(
          data.message || "Failed to shorten URL"
        );

      }


      setShortUrl(data.shortUrl);


    } catch (err) {

      console.log("ERROR:", err);

      setError(err.message);

    }


    setLoading(false);

  }



  async function copyLink(){

    await navigator.clipboard.writeText(shortUrl);

    alert("Copied!");

  }



  return (

    <div className="w-full max-w-xl mx-auto mt-10">


      <form
        onSubmit={handleSubmit}
        className="flex gap-3"
      >


        <input

          type="url"

          placeholder="Paste your long URL..."

          value={url}

          onChange={(e)=>setUrl(e.target.value)}

          className="flex-1 border border-gray-300 p-3 rounded text-black"

          required

        />


        <button

          type="submit"

          disabled={loading}

          className="bg-black text-white px-5 py-3 rounded disabled:bg-gray-500"

        >

          {
            loading 
            ? "Creating..." 
            : "Shorten"
          }

        </button>


      </form>



      {
        error && (

          <div className="mt-4 p-3 bg-red-100 text-red-700 rounded">

            {error}

          </div>

        )
      }



      {
        shortUrl && (

          <div className="mt-5 p-4 border rounded">


            <p className="text-sm mb-2">

              Your short link:

            </p>


            <div className="flex gap-2">


              <a

                href={shortUrl}

                target="_blank"

                className="text-blue-600 break-all flex-1"

              >

                {shortUrl}

              </a>



              <button

                onClick={copyLink}

                type="button"

                className="bg-gray-200 px-3 rounded"

              >

                Copy

              </button>


            </div>


          </div>

        )
      }


    </div>

  );

}
