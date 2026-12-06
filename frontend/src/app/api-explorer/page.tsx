"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { Button } from "@/components/common/Button";

/**
 * Interactive API & GraphQL Explorer Page.
 * Allows developers and instructors to verify backend GraphQL and REST operations.
 */
export default function ApiExplorerPage() {
  const [activeTab, setActiveTab] = useState<"graphql" | "rest">("graphql");

  // GraphQL State
  const defaultGraphQLQuery = `query GetRestaurantOverview {
  tables {
    id
    tableNumber
    capacity
    status
    orders {
      id
      status
      totalAmount
      guest {
        name
      }
      items {
        quantity
        food {
          name
          price
        }
      }
    }
  }
  foods(isAvailable: true) {
    id
    name
    price
    category {
      name
    }
  }
}`;

  const [graphqlQuery, setGraphqlQuery] = useState<string>(defaultGraphQLQuery);
  const [graphqlResult, setGraphqlResult] = useState<string | null>(null);
  const [isGraphqlLoading, setIsGraphqlLoading] = useState<boolean>(false);

  // REST State
  const [restEndpoint, setRestEndpoint] = useState<string>("/api/tables");
  const [restMethod, setRestMethod] = useState<string>("GET");
  const [restBody, setRestBody] = useState<string>("");
  const [restResult, setRestResult] = useState<string | null>(null);
  const [isRestLoading, setIsRestLoading] = useState<boolean>(false);

  const handleExecuteGraphQL = async () => {
    setIsGraphqlLoading(true);
    setGraphqlResult(null);
    try {
      const res = await fetch("/graphql", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: graphqlQuery }),
      });
      const data = await res.json();
      setGraphqlResult(JSON.stringify(data, null, 2));
    } catch (err: any) {
      setGraphqlResult(JSON.stringify({ error: err.message }, null, 2));
    } finally {
      setIsGraphqlLoading(false);
    }
  };

  const handleExecuteRest = async () => {
    setIsRestLoading(true);
    setRestResult(null);
    try {
      const options: RequestInit = {
        method: restMethod,
        headers: { "Content-Type": "application/json" },
      };
      if (restMethod !== "GET" && restBody.trim()) {
        options.body = restBody;
      }

      const res = await fetch(restEndpoint, options);
      const data = await res.json();
      setRestResult(JSON.stringify(data, null, 2));
    } catch (err: any) {
      setRestResult(JSON.stringify({ error: err.message }, null, 2));
    } finally {
      setIsRestLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          API & GraphQL Interactive Explorer
        </h1>
        <p className="text-sm text-slate-500">
          Test and verify both GraphQL queries and REST CRUD endpoints directly against the Express backend
        </p>
      </div>

      {/* Mode Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200">
        <button
          type="button"
          onClick={() => setActiveTab("graphql")}
          className={`px-4 py-2.5 text-xs font-bold transition border-b-2 ${
            activeTab === "graphql"
              ? "border-amber-600 text-amber-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          GraphQL Query Tester (/graphql)
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("rest")}
          className={`px-4 py-2.5 text-xs font-bold transition border-b-2 ${
            activeTab === "rest"
              ? "border-amber-600 text-amber-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          REST API Tester (/api/...)
        </button>
      </div>

      {/* GraphQL Tab */}
      {activeTab === "graphql" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Query Editor */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                GraphQL Query Editor
              </span>
              <Button
                variant="primary"
                size="sm"
                isLoading={isGraphqlLoading}
                leftIcon={<Play className="w-3.5 h-3.5 fill-current" />}
                onClick={handleExecuteGraphQL}
              >
                Execute Query
              </Button>
            </div>

            <textarea
              rows={14}
              value={graphqlQuery}
              onChange={(e) => setGraphqlQuery(e.target.value)}
              className="w-full p-3 font-mono text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
            />

            <div className="flex items-center gap-2 pt-1">
              <span className="text-[11px] text-slate-400 font-semibold">Presets:</span>
              <button
                type="button"
                onClick={() =>
                  setGraphqlQuery(`query GetFoods {
  foods {
    id
    name
    price
    isAvailable
    category {
      name
    }
  }
}`)
                }
                className="text-[11px] text-amber-600 hover:underline font-semibold"
              >
                Foods
              </button>
              <span className="text-slate-300">•</span>
              <button
                type="button"
                onClick={() =>
                  setGraphqlQuery(`query GetTables {
  tables {
    id
    tableNumber
    capacity
    status
  }
}`)
                }
                className="text-[11px] text-amber-600 hover:underline font-semibold"
              >
                Tables
              </button>
              <span className="text-slate-300">•</span>
              <button
                type="button"
                onClick={() =>
                  setGraphqlQuery(`query GetOrders {
  orders {
    id
    status
    totalAmount
    guest {
      name
    }
  }
}`)
                }
                className="text-[11px] text-amber-600 hover:underline font-semibold"
              >
                Orders
              </button>
            </div>
          </div>

          {/* Response Output */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 shadow-sm space-y-3 flex flex-col">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Response Payload
            </span>
            <div className="flex-1 overflow-auto bg-slate-950 p-4 rounded-xl border border-slate-800/80 max-h-[380px]">
              {graphqlResult ? (
                <pre className="text-xs font-mono text-emerald-400 whitespace-pre">
                  {graphqlResult}
                </pre>
              ) : (
                <span className="text-xs text-slate-600 italic">
                  Press &ldquo;Execute Query&rdquo; to send the GraphQL request.
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* REST Tab */}
      {activeTab === "rest" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Endpoint Form */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                REST Endpoint
              </span>
              <Button
                variant="secondary"
                size="sm"
                isLoading={isRestLoading}
                leftIcon={<Play className="w-3.5 h-3.5 fill-current" />}
                onClick={handleExecuteRest}
              >
                Send Request
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <select
                value={restMethod}
                onChange={(e) => setRestMethod(e.target.value)}
                className="px-3 py-2 border border-slate-300 rounded-xl text-xs font-bold bg-white focus:outline-none"
              >
                <option value="GET">GET</option>
                <option value="POST">POST</option>
                <option value="PUT">PUT</option>
                <option value="PATCH">PATCH</option>
                <option value="DELETE">DELETE</option>
              </select>

              <input
                type="text"
                value={restEndpoint}
                onChange={(e) => setRestEndpoint(e.target.value)}
                placeholder="/api/foods"
                className="flex-1 px-3.5 py-2 text-xs font-mono rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
              />
            </div>

            {restMethod !== "GET" && (
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">
                  JSON Request Body:
                </label>
                <textarea
                  rows={8}
                  value={restBody}
                  onChange={(e) => setRestBody(e.target.value)}
                  placeholder='{"name": "New Dish", "price": 12.5}'
                  className="w-full p-3 font-mono text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none"
                />
              </div>
            )}

            <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-2 text-[11px]">
              <span className="text-slate-400 font-semibold">Quick Presets:</span>
              <button
                type="button"
                onClick={() => {
                  setRestEndpoint("/api/foods");
                  setRestMethod("GET");
                }}
                className="text-amber-600 font-semibold hover:underline"
              >
                GET /api/foods
              </button>
              <button
                type="button"
                onClick={() => {
                  setRestEndpoint("/api/orders");
                  setRestMethod("GET");
                }}
                className="text-amber-600 font-semibold hover:underline"
              >
                GET /api/orders
              </button>
              <button
                type="button"
                onClick={() => {
                  setRestEndpoint("/api/tables");
                  setRestMethod("GET");
                }}
                className="text-amber-600 font-semibold hover:underline"
              >
                GET /api/tables
              </button>
              <button
                type="button"
                onClick={() => {
                  setRestEndpoint("/api/categories");
                  setRestMethod("GET");
                }}
                className="text-amber-600 font-semibold hover:underline"
              >
                GET /api/categories
              </button>
            </div>
          </div>

          {/* Response Payload */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 shadow-sm space-y-3 flex flex-col">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Response Payload
            </span>
            <div className="flex-1 overflow-auto bg-slate-950 p-4 rounded-xl border border-slate-800/80 max-h-[380px]">
              {restResult ? (
                <pre className="text-xs font-mono text-cyan-400 whitespace-pre">
                  {restResult}
                </pre>
              ) : (
                <span className="text-xs text-slate-600 italic">
                  Press &ldquo;Send Request&rdquo; to test endpoint.
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
