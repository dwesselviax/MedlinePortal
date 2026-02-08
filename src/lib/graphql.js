import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';
import { gql } from '@apollo/client';

// Default endpoint - will be configurable
const GRAPHQL_ENDPOINT = 'https://api.viax.io/graphql';

let jwtToken = '';

export const setJwtToken = (token) => {
  jwtToken = token;
  // Persist to localStorage for session continuity
  localStorage.setItem('viax_jwt_token', token);
};

export const getJwtToken = () => {
  if (!jwtToken) {
    jwtToken = localStorage.getItem('viax_jwt_token') || '';
  }
  return jwtToken;
};

export const clearJwtToken = () => {
  jwtToken = '';
  localStorage.removeItem('viax_jwt_token');
};

const httpLink = createHttpLink({
  uri: GRAPHQL_ENDPOINT,
  credentials: 'include',
});

const authLink = setContext((_, { headers }) => {
  const token = getJwtToken();
  return {
    headers: {
      ...headers,
      ...(token ? { authorization: `Bearer ${token}` } : {}),
    },
  };
});

export const apolloClient = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache(),
  defaultOptions: {
    watchQuery: {
      fetchPolicy: 'cache-and-network',
    },
    query: {
      fetchPolicy: 'cache-and-network',
    },
  },
});

// GraphQL Query Templates for viax integration
export const VIAX_QUERIES = {
  SEARCH_PRODUCTS: gql`
    query SearchProducts($filter: String, $first: Int) {
      filterViaxProduct(_first: $first, _filter: $filter) {
        edges {
          node {
            maId
            maName
            maDescription
            maCategories {
              catId
              catName
            }
          }
        }
      }
    }
  `,

  GET_PRODUCT_DETAIL: gql`
    query GetProductDetail($maId: String!) {
      getViaxProduct(maId: $maId) {
        maId
        maName
        maDescription
        maCategories {
          catId
          catName
        }
        maManufacturer
        maPricePerUnit
      }
    }
  `,

  GET_ORDERS: gql`
    query GetOrders($filter: String, $first: Int) {
      filterOrder(_first: $first, _filter: $filter) {
        edges {
          node {
            biId
            biDescription
            biStatus
            biCreatedDate
            biItems {
              edges {
                node {
                  biiId
                  biiQuantity
                  biiUnitPrice
                }
              }
            }
          }
        }
      }
    }
  `,

  GET_ORDER_DETAIL: gql`
    query GetOrder($biId: String!) {
      getOrder(biId: $biId) {
        biId
        biDescription
        biStatus
        biCreatedDate
        biItems {
          edges {
            node {
              biiId
              biiQuantity
              biiUnitPrice
            }
          }
        }
      }
    }
  `,

  GET_INVOICES: gql`
    query GetInvoices($filter: String, $first: Int) {
      filterInvoice(_first: $first, _filter: $filter) {
        edges {
          node {
            biId
            biDescription
            biStatus
            biCreatedDate
          }
        }
      }
    }
  `,

  SEARCH_PARTIES: gql`
    query SearchParties($filter: String, $first: Int) {
      filterOrganisation(_first: $first, _filter: $filter) {
        edges {
          node {
            paId
            paName
            paDescription
          }
        }
      }
    }
  `,

  GET_PARTY_DETAIL: gql`
    query GetPartyDetail($paId: String!) {
      getOrganisation(paId: $paId) {
        paId
        paName
        paDescription
      }
    }
  `,
};

// GraphQL Mutations for viax integration
export const VIAX_MUTATIONS = {
  CREATE_ORDER: gql`
    mutation CreateOrder($input: OrderInput!) {
      createOrder(input: $input) {
        biId
        biDescription
        biStatus
        biCreatedDate
      }
    }
  `,

  UPDATE_ORDER_STATUS: gql`
    mutation UpdateOrderStatus($input: OrderInput!) {
      updateOrder(input: $input) {
        biId
        biStatus
      }
    }
  `,

  CREATE_INVOICE: gql`
    mutation CreateInvoice($input: InvoiceInput!) {
      createInvoice(input: $input) {
        biId
        biDescription
        biStatus
      }
    }
  `,
};

// Export helper function to update GraphQL endpoint
export const setGraphqlEndpoint = (endpoint) => {
  const newHttpLink = createHttpLink({
    uri: endpoint,
    credentials: 'include',
  });

  apolloClient.setLink(authLink.concat(newHttpLink));
};

// Helper to clear Apollo cache on logout
export const clearApolloCache = () => {
  apolloClient.cache.reset();
  clearJwtToken();
};
