import { useState, useEffect } from "react";
import bafoka from "../assets/images/bafoka.png";
export default function Dashboard() {
  const [transactions, setTransactions] = useState([
    {
      id: "0x123",
      product: "plantain",
      exchange: "15 Bafoka",
      buyer: "Alice",
      status: "Success",
    },
    {
      id: "0x456",
      product: "potatoa",
      exchange: "20 Bafoka",
      buyer: "Bob",
      status: "Pending",
    },
  ]);
  const [walletBalance, setWalletBalance] = useState(0);
  const [loading, setLoading] = useState(true);

  // Fetch transactions and wallet balance from backend
  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        // Replace this URL with your backend endpoint
        const res = await fetch("/api/transactions");
        const data = await res.json();
        setTransactions(data.transactions || []);
        setWalletBalance(data.walletBalance || 0);
      } catch (err) {
        console.error("Failed to fetch transactions:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // Placeholder handlers for buttons
  const handleVerifyTransactions = () => {
    // Here you can call your backend API to verify transactions
    // For now, let's just log the current transactions
    console.log("Verifying transactions:", transactions);
    alert("Transactions verified (placeholder action)");
  };

  const handleAddProduct = () => {
    // Placeholder for adding a product
    console.log("Adding a new product");
    alert("Add Product action triggered");
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-950  shadow-md hidden md:flex flex-col">
        <div className="px-6 py-4 bg-indigo-600 text-white font-bold text-lg">
          RuralChain
        </div>
        <nav className="flex-1 px-4 py-6 space-y-4 text-gray-700">
          <a href="#" className="block p-2 rounded hover:bg-indigo-100">
            📊 Dashboard
          </a>
          <a href="#" className="block p-2 rounded hover:bg-indigo-100">
            💰 Transactions
          </a>
          <a href="#" className="block p-2 rounded hover:bg-indigo-100">
            🛒 Products
          </a>
          <a href="#" className="block p-2 rounded hover:bg-indigo-100">
            👥 Vendors / Users
          </a>
          <a href="#" className="block p-2 rounded hover:bg-indigo-100">
            🔗 Blockchain
          </a>
          <a href="#" className="block p-2 rounded hover:bg-indigo-100">
            ⚙️ Settings
          </a>
        </nav>
        <div className="p-4 border-t text-gray-500 text-sm">
          © 2025 RuralChain
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-indigo-600 text-white flex justify-between items-center px-6 py-4 shadow-md">
          <h1 className="text-xl font-bold">Dashboard</h1>
          <div className="flex items-center gap-4">
            <span className="font-medium">Admin</span>
            <img
              src="https://via.placeholder.com/32"
              alt="profile"
              className="rounded-full"
            />
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6 gap-10">
          <div className="flex flex-col gap-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Stat Cards */}
              {/* first card */}
              <div className="group relative flex flex-col w-80 rounded-xl bg-slate-950 p-4 shadow-2xl transition-all duration-300 hover:scale-[1.02] hover:shadow-indigo-500/20">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-20 blur-sm transition-opacity duration-300 group-hover:opacity-30" />
                <div className="absolute inset-px rounded-[11px] bg-slate-950" />
                <div className="relative">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500">
                        <svg
                          className="h-4 w-4 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                          />
                        </svg>
                      </div>
                      <h3 className="text-sm font-semibold text-white">
                        Performance Analytics
                      </h3>
                    </div>
                    <span className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-1 text-xs font-medium text-emerald-500">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Live
                    </span>
                  </div>
                  <div className="mb-4 grid grid-cols-2 gap-4">
                    <div className="rounded-lg bg-slate-900/50 p-3">
                      <p className="text-xs font-medium text-slate-400">
                        Total users
                      </p>
                      <p className="text-lg font-semibold text-white">24.5K</p>
                      <span className="text-xs font-medium text-emerald-500">
                        +12.3%
                      </span>
                    </div>
                    <div className="rounded-lg bg-slate-900/50 p-3">
                      <p className="text-xs font-medium text-slate-400">
                        vendors
                      </p>
                      <p className="text-lg font-semibold text-white">1.2K</p>
                      <span className="text-xs font-medium text-emerald-500">
                        +8.1%
                      </span>
                    </div>
                  </div>
                  <div className="mb-4 h-24 w-full overflow-hidden rounded-lg bg-slate-900/50 p-3">
                    <div className="flex h-full w-full items-end justify-between gap-1">
                      <div className="h-[40%] w-3 rounded-sm bg-indigo-500/30">
                        <div className="h-[60%] w-full rounded-sm bg-indigo-500 transition-all duration-300" />
                      </div>
                      <div className="h-[60%] w-3 rounded-sm bg-indigo-500/30">
                        <div className="h-[40%] w-full rounded-sm bg-indigo-500 transition-all duration-300" />
                      </div>
                      <div className="h-[75%] w-3 rounded-sm bg-indigo-500/30">
                        <div className="h-[80%] w-full rounded-sm bg-indigo-500 transition-all duration-300" />
                      </div>
                      <div className="h-[45%] w-3 rounded-sm bg-indigo-500/30">
                        <div className="h-[50%] w-full rounded-sm bg-indigo-500 transition-all duration-300" />
                      </div>
                      <div className="h-[85%] w-3 rounded-sm bg-indigo-500/30">
                        <div className="h-[90%] w-full rounded-sm bg-indigo-500 transition-all duration-300" />
                      </div>
                      <div className="h-[65%] w-3 rounded-sm bg-indigo-500/30">
                        <div className="h-[70%] w-full rounded-sm bg-indigo-500 transition-all duration-300" />
                      </div>
                      <div className="h-[95%] w-3 rounded-sm bg-indigo-500/30">
                        <div className="h-[85%] w-full rounded-sm bg-indigo-500 transition-all duration-300" />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-slate-400">
                        Last 7 days
                      </span>
                      <svg
                        className="h-4 w-4 text-slate-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </div>
                    <button className="flex items-center gap-1 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 px-3 py-1 text-xs font-medium text-white transition-all duration-300 hover:from-indigo-600 hover:to-purple-600">
                      View Details
                      <svg
                        className="h-3 w-3"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              {/* second card */}
              <div className="group relative flex flex-col w-80 rounded-xl bg-slate-950 p-4 shadow-2xl transition-all duration-300 hover:scale-[1.02] hover:shadow-indigo-500/20">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-20 blur-sm transition-opacity duration-300 group-hover:opacity-30" />
                <div className="absolute inset-px rounded-[11px] bg-slate-950" />
                <div className="relative">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500">
                        <svg
                          className="h-4 w-4 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                          />
                        </svg>
                      </div>
                      <h3 className="text-sm font-semibold text-white">
                        Transaction Analytics
                      </h3>
                    </div>
                    <span className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-1 text-xs font-medium text-emerald-500">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Live
                    </span>
                  </div>
                  <div className="mb-4 grid grid-cols-2 gap-4">
                    <div className="rounded-lg bg-slate-900/50 p-3">
                      <p className="text-xs font-medium text-slate-400">
                        Transactions
                      </p>
                      <p className="text-lg font-semibold text-white">24.5K</p>
                      <span className="text-xs font-medium text-emerald-500">
                        +12.3%
                      </span>
                    </div>
                  </div>
                  <div className="mb-4 h-24 w-full overflow-hidden rounded-lg bg-slate-900/50 p-3">
                    <div className="flex h-full w-full items-end justify-between gap-1">
                      <div className="h-[40%] w-3 rounded-sm bg-indigo-500/30">
                        <div className="h-[60%] w-full rounded-sm bg-indigo-500 transition-all duration-300" />
                      </div>
                      <div className="h-[60%] w-3 rounded-sm bg-indigo-500/30">
                        <div className="h-[40%] w-full rounded-sm bg-indigo-500 transition-all duration-300" />
                      </div>
                      <div className="h-[75%] w-3 rounded-sm bg-indigo-500/30">
                        <div className="h-[80%] w-full rounded-sm bg-indigo-500 transition-all duration-300" />
                      </div>
                      <div className="h-[45%] w-3 rounded-sm bg-indigo-500/30">
                        <div className="h-[50%] w-full rounded-sm bg-indigo-500 transition-all duration-300" />
                      </div>
                      <div className="h-[85%] w-3 rounded-sm bg-indigo-500/30">
                        <div className="h-[90%] w-full rounded-sm bg-indigo-500 transition-all duration-300" />
                      </div>
                      <div className="h-[65%] w-3 rounded-sm bg-indigo-500/30">
                        <div className="h-[70%] w-full rounded-sm bg-indigo-500 transition-all duration-300" />
                      </div>
                      <div className="h-[95%] w-3 rounded-sm bg-indigo-500/30">
                        <div className="h-[85%] w-full rounded-sm bg-indigo-500 transition-all duration-300" />
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-slate-400">
                        Last 7 days
                      </span>
                      <svg
                        className="h-4 w-4 text-slate-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </div>
                    <button className="flex items-center gap-1 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 px-3 py-1 text-xs font-medium text-white transition-all duration-300 hover:from-indigo-600 hover:to-purple-600">
                      View Details
                      <svg
                        className="h-3 w-3"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              {/* third card */}
              <div className="p-4 bg-slate-950 shadow-[ -10px_-10px_20px_white,10px_10px_20px_rgb(153,161,175),inset_-10px_-10px_20px_rgb(209,213,220)] max-w-xs rounded-2xl">
                {/* Title */}
                <div className="flex items-center">
                  <img src={bafoka} alt="" className="w-10 h-10" />
                  <p className="ml-2 text-white text-sm">Wallet balance</p>
                  <p className="ml-2 text-green-700 font-semibold flex">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 1792 1792"
                      fill="currentColor"
                      height={20}
                      width={20}
                      className="mr-1"
                    >
                      <path d="M1408 1216q0 26-19 45t-45 19h-896q-26 0-45-19t-19-45 19-45l448-448q19-19 45-19t45 19l448 448q19 19 19 45z" />
                    </svg>
                    20%
                  </p>
                </div>

                {/* Data */}
                <div className="flex flex-col justify-start">
                  <p className="mt-4 mb-4 text-gray-800 text-4xl leading-10 font-bold text-left">
                    {walletBalance}
                  </p>

                  {/* Range Bar */}
                  <div className="relative bg-gray-200 shadow-[-2px_-2px_4px_white,2px_2px_4px_rgb(153,161,175)] w-full h-2 rounded">
                    <div className="absolute top-0 left-0 bg-emerald-500 w-[76%] h-full rounded"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Transactions Table */}
            <div className="col-span-1 md:col-span-2 lg:col-span-4 bg-slate-950 shadow rounded-2xl p-4">
              <h2 className="text-lg font-semibold mb-4 text-white">
                Recent Transactions
              </h2>
              {loading ? (
                <p className="text-white">Loading...</p>
              ) : (
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-black text-left">
                      <th className="p-2 text-white">Tx ID</th>
                      <th className="p-2 text-white">Product</th>
                      <th className="p-2 text-white">Exchange</th>
                      <th className="p-2 text-white">Buyer</th>
                      <th className="p-2 text-white">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((tx) => (
                      <tr key={tx.id} className="border-t">
                        <td className="p-2 font-mono text-white">{tx.id}</td>
                        <td className="p-2 text-white">{tx.product}</td>
                        <td className="p-2 text-white">{tx.exchange}</td>
                        <td className="p-2 text-white">{tx.buyer}</td>
                        <td
                          className={`p-2 ${
                            tx.status === "Success"
                              ? "text-green-600"
                              : "text-red-500"
                          }`}
                        >
                          {tx.status}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {/* Blockchain Actions */}
              <div className="col-span-1 md:col-span-2 lg:col-span-4 flex justify-center gap-4 mt-6">
                <button
                  className="bg-indigo-600 text-white rounded-xl px-6 py-2 shadow"
                  onClick={() => handleVerifyTransactions()}
                >
                  Verify Transaction
                </button>
                <button
                  className="bg-emerald-600 text-white rounded-xl px-6 py-2 shadow"
                  onClick={() => handleAddProduct()}
                >
                  Add Product
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
