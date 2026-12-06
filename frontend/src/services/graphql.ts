/**
 * Resolves GraphQL endpoint: in browser, uses relative "/graphql" to route
 * through Next.js proxy rewrites without cross-origin or port restrictions.
 */
const getGraphQLUrl = (): string => {
  if (typeof window !== "undefined") {
    return process.env.NEXT_PUBLIC_GRAPHQL_URL && process.env.NEXT_PUBLIC_GRAPHQL_URL.startsWith("http")
      ? process.env.NEXT_PUBLIC_GRAPHQL_URL
      : "/graphql";
  }
  return process.env.NEXT_PUBLIC_GRAPHQL_URL || "http://localhost:4000/graphql";
};

export async function fetchGraphQL<T = any>(query: string, variables: Record<string, any> = {}): Promise<T> {
  const url = getGraphQLUrl();

  const makeRequest = async (targetUrl: string) => {
    const res = await fetch(targetUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query, variables }),
    });

    const json = await res.json();
    if (json.errors && json.errors.length > 0) {
      throw new Error(json.errors[0].message || "GraphQL request failed");
    }

    return json.data;
  };

  try {
    return await makeRequest(url);
  } catch (err: any) {
    // If browser request to absolute URL failed, retry via relative proxy path
    if (typeof window !== "undefined" && url !== "/graphql") {
      try {
        return await makeRequest("/graphql");
      } catch {
        // fall through
      }
    }
    throw err;
  }
}

export const GRAPHQL_QUERIES = {
  GET_OVERVIEW: `
    query GetOverview {
      tables {
        id
        tableNumber
        capacity
        status
        orders {
          id
          status
          totalAmount
          createdAt
          guest {
            name
          }
          items {
            id
            quantity
            unitPrice
            notes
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
    }
  `,

  GET_FOODS: `
    query GetFoods($categoryId: ID, $isAvailable: Boolean) {
      foods(categoryId: $categoryId, isAvailable: $isAvailable) {
        id
        name
        price
        isAvailable
        category {
          id
          name
        }
      }
    }
  `,
};
