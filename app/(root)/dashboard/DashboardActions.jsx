"use client";

export default function DashboardActions({ id }) {

  async function deleteLink() {

    const ok = confirm("Delete this link?");

    if (!ok) return;

    await fetch("/api/urls/delete", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id,
      }),
    });

    window.location.reload();
  }


  return (
    <div className="flex gap-3">

      <button
        className="bg-blue-600 text-white px-4 py-2 rounded-lg"
      >
        Edit
      </button>


      <button
        onClick={deleteLink}
        className="bg-red-600 text-white px-4 py-2 rounded-lg"
      >
        Delete
      </button>

    </div>
  );
}