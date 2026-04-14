import React, { useMemo, useState } from "react";
import ProfileModal from "../components/ProfileModal";

const logoPath = "https://www.kitcoek.in/images/Navbar/LogoVector.png";

export default function Directory() {
  
  const alumniData = [
  { name: "Asha Patil", batch: 2018, city: "Pune", company: "Google", img: "/profile.png", email: "asha.patil@alumni.kitcoek.edu", bio: "ML Engineer at Google." },
  { name: "Rohan Deshmukh", batch: 2017, city: "Kolhapur", company: "Bosch", img: "/profile.png", email: "rohan.deshmukh@alumni.kitcoek.edu", bio: "Senior Engineer at Bosch." },
  { name: "Sneha Khot", batch: 2020, city: "Mumbai", company: "Amazon", img: "/profile.png", email: "sneha.khot@alumni.kitcoek.edu", bio: "Data Scientist at Amazon." },
  { name: "Aniket Kulkarni", batch: 2019, city: "Pune", company: "Infosys", img: "/profile.png", email: "aniket.kulkarni@alumni.kitcoek.edu", bio: "Fullstack Developer." },
  { name: "Prajakta Jadhav", batch: 2016, city: "Bengaluru", company: "Wipro", img: "/profile.png", email: "prajakta.jadhav@alumni.kitcoek.edu", bio: "Project Lead at Wipro." },
  { name: "Omkar Patil", batch: 2015, city: "Pune", company: "Accenture", img: "/profile.png", email: "omkar.patil@alumni.kitcoek.edu", bio: "Consultant." },
  { name: "Kunal Naik", batch: 2021, city: "Kolhapur", company: "TCS", img: "/profile.png", email: "kunal.naik@alumni.kitcoek.edu", bio: "DevOps Engineer." },
  { name: "Priya Joshi", batch: 2018, city: "Mumbai", company: "Cognizant", img: "/profile.png", email: "priya.joshi@alumni.kitcoek.edu", bio: "UI/UX Designer." },
  { name: "Siddhesh Pawar", batch: 2019, city: "Delhi", company: "Tata Motors", img: "/profile.png", email: "siddhesh.pawar@alumni.kitcoek.edu", bio: "Mechanical Engineer." },
  { name: "Nikita Shinde", batch: 2022, city: "Pune", company: "Persistent", img: "/profile.png", email: "nikita.shinde@alumni.kitcoek.edu", bio: "Frontend Developer." },
  { name: "Aditya Sawant", batch: 2020, city: "Goa", company: "Siemens", img: "/profile.png", email: "aditya.sawant@alumni.kitcoek.edu", bio: "Automation Engineer." },
  { name: "Megha Yadav", batch: 2017, city: "Pune", company: "Capgemini", img: "/profile.png", email: "megha.yadav@alumni.kitcoek.edu", bio: "Consultant." },
  { name: "Harshad Ingle", batch: 2016, city: "Mumbai", company: "KPMG", img: "/profile.png", email: "harshad.ingle@alumni.kitcoek.edu", bio: "Business Analyst." },
  { name: "Srushti Kulkarni", batch: 2018, city: "Pune", company: "L&T", img: "/profile.png", email: "srushti.kulkarni@alumni.kitcoek.edu", bio: "Civil Engineer." },
  { name: "Yash Rajmane", batch: 2022, city: "Kolhapur", company: "Tech Mahindra", img: "/profile.png", email: "yash.rajmane@alumni.kitcoek.edu", bio: "Software Engineer." },
  { name: "Sayali Mane", batch: 2015, city: "Nashik", company: "Deloitte", img: "/profile.png", email: "sayali.mane@alumni.kitcoek.edu", bio: "Consultant." },
  { name: "Jayesh Chavan", batch: 2019, city: "Bengaluru", company: "Amazon", img: "/profile.png", email: "jayesh.chavan@alumni.kitcoek.edu", bio: "SDE at Amazon." },
  { name: "Tanvi Lokhande", batch: 2020, city: "Pune", company: "Infosys", img: "/profile.png", email: "tanvi.lokhande@alumni.kitcoek.edu", bio: "QA Engineer." },
  { name: "Chinmay Patankar", batch: 2018, city: "Kolhapur", company: "Tata Motors", img: "/profile.png", email: "chinmay.patankar@alumni.kitcoek.edu", bio: "Design Engineer." },
  { name: "Amruta Mule", batch: 2017, city: "Mumbai", company: "Reliance", img: "/profile.png", email: "amruta.mule@alumni.kitcoek.edu", bio: "Supply Chain Analyst." },
  { name: "Sanket Dhotre", batch: 2021, city: "Pune", company: "HCL", img: "/profile.png", email: "sanket.dhotre@alumni.kitcoek.edu", bio: "Cloud Engineer." },
  { name: "Rutuja Pawar", batch: 2016, city: "Satara", company: "Infosys", img: "/profile.png", email: "rutuja.pawar@alumni.kitcoek.edu", bio: "Technical Lead." },
  { name: "Vishal More", batch: 2014, city: "Pune", company: "Wipro", img: "/profile.png", email: "vishal.more@alumni.kitcoek.edu", bio: "Engineering Manager." }
];


  // UI state
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("All");
  const [company, setCompany] = useState("All");
  const [batch, setBatch] = useState("All");
  const [sort, setSort] = useState("name-asc"); // name-asc, name-desc, batch-desc, batch-asc
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  // pagination settings
  const PAGE_SIZE = 9;

  // unique filter options
  const uniqueCities = ["All", ...Array.from(new Set(alumniData.map(a => a.city)))];
  const uniqueCompanies = ["All", ...Array.from(new Set(alumniData.map(a => a.company)))];
  const uniqueYears = ["All", ...Array.from(new Set(alumniData.map(a => a.batch))).sort((a,b)=>b-a)];

  // filtered + searched list (memoized)
  const filtered = useMemo(() => {
    return alumniData.filter(a => {
      const matchesSearch = search.trim() === "" || a.name.toLowerCase().includes(search.toLowerCase());
      const matchesCity = city === "All" || a.city === city;
      const matchesCompany = company === "All" || a.company === company;
      const matchesBatch = batch === "All" || Number(batch) === a.batch;
      return matchesSearch && matchesCity && matchesCompany && matchesBatch;
    });
  }, [alumniData, search, city, company, batch]);

  // sorted list (memoized)
  const sorted = useMemo(() => {
    const copy = [...filtered];
    if (sort === "name-asc") copy.sort((a,b) => a.name.localeCompare(b.name));
    if (sort === "name-desc") copy.sort((a,b) => b.name.localeCompare(a.name));
    if (sort === "batch-desc") copy.sort((a,b) => b.batch - a.batch);
    if (sort === "batch-asc") copy.sort((a,b) => a.batch - b.batch);
    return copy;
  }, [filtered, sort]);

  // pagination
  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const paginated = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // reset page when filters change
  React.useEffect(() => setPage(1), [search, city, company, batch, sort]);

  // open profile modal
  function openProfile(item) {
    setSelected(item);
    setModalOpen(true);
  }

  // Export CSV (Name,Email) for the current filtered+sorted list (all pages)
  function exportCSV() {
    const rows = [["Name", "Email"], ...sorted.map(s => [s.name, s.email])];
    const csvContent = rows.map(r => r.map(cell => `"${String(cell).replace(/"/g,'""')}"`).join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `alumni-export-${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="fade-in">

      {/* header with logo */}
      <div className="flex items-center gap-4 mb-6">
        <img src={logoPath} alt="KITCOEK" className="h-12" />
        <div>
          <h1 className="text-3xl font-bold text-blue-900">Alumni Directory</h1>
          <p className="text-gray-600">Search & filter the KITCOEK alumni network.</p>
        </div>
      </div>

      {/* controls */}
      <div className="bg-white shadow rounded-xl p-6 mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search by name..."
          className="px-4 py-3 border rounded-lg"
        />

        <div className="flex gap-3">
          <select className="flex-1 px-3 py-3 border rounded-lg" value={city} onChange={e=>setCity(e.target.value)}>
            {uniqueCities.map((c,i)=>(<option key={i} value={c}>{c}</option>))}
          </select>

          <select className="flex-1 px-3 py-3 border rounded-lg" value={company} onChange={e=>setCompany(e.target.value)}>
            {uniqueCompanies.map((c,i)=>(<option key={i} value={c}>{c}</option>))}
          </select>
        </div>

        <div className="flex gap-3 items-center">
          <select value={batch} onChange={e=>setBatch(e.target.value)} className="px-3 py-3 border rounded-lg">
            {uniqueYears.map((y,i)=>(<option key={i} value={y}>{y}</option>))}
          </select>

          <select value={sort} onChange={e=>setSort(e.target.value)} className="px-3 py-3 border rounded-lg">
            <option value="name-asc">Name A → Z</option>
            <option value="name-desc">Name Z → A</option>
            <option value="batch-desc">Newest Batch</option>
            <option value="batch-asc">Oldest Batch</option>
          </select>

          <button onClick={exportCSV} className="ml-auto bg-green-600 text-white px-4 py-2 rounded-lg shadow">
            Export (Name, Email)
          </button>
        </div>
      </div>

      {/* results info */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-gray-600">{sorted.length} result(s) found</p>
        <div className="text-sm text-gray-600">Page {page} of {totalPages}</div>
      </div>

      {/* grid */}
      <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-6 mb-8">
        {paginated.map((a, idx) => (
          <div key={idx} className="bg-white shadow rounded-xl p-4 card-hover">
            <img src={a.img} alt={a.name} className="w-full h-48 object-contain rounded-lg" />
            <h3 className="text-xl font-semibold text-blue-900 mt-3">{a.name}</h3>
            <p className="text-gray-600 text-sm">{a.company} • Batch {a.batch}</p>
            <p className="text-gray-500 text-sm mt-1">City: {a.city}</p>
            <div className="mt-3 flex gap-2">
              <button onClick={() => openProfile(a)} className="flex-1 bg-blue-700 text-white py-2 rounded-lg">View Profile</button>
              <a href={`mailto:${a.email}`} className="px-4 py-2 rounded-lg border text-sm">Email</a>
            </div>
          </div>
        ))}
      </div>

      {/* pagination controls */}
      <div className="flex items-center justify-center gap-2">
        <button
          onClick={() => setPage(p => Math.max(1, p - 1))}
          disabled={page === 1}
          className={`px-3 py-2 rounded ${page===1 ? "bg-gray-200":"bg-white border"}`}
        >
          Previous
        </button>

        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            onClick={() => setPage(i + 1)}
            className={`px-3 py-2 rounded ${page === i+1 ? "bg-blue-700 text-white" : "bg-white border"}`}
          >
            {i + 1}
          </button>
        ))}

        <button
          onClick={() => setPage(p => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
          className={`px-3 py-2 rounded ${page===totalPages ? "bg-gray-200":"bg-white border"}`}
        >
          Next
        </button>
      </div>

      {/* profile modal */}
      <ProfileModal open={modalOpen} onClose={() => setModalOpen(false)} alumni={selected} />

    </div>
  );
}
