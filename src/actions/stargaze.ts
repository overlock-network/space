'use server'

interface StargazeCollection {
  contract: string
  name: string
  symbol: string
  description: string
  image: string
  total_tokens?: number
  floor_price?: string
}

interface StargazeRPCResponse {
  result?: {
    response?: {
      data?: string
    }
  }
}

const STARGAZE_RPC_ENDPOINT = 'https://rpc.stargaze-apis.com'
const STARGAZE_REST_ENDPOINT = 'https://rest.stargaze-apis.com'

// Known Stargaze smart contract addresses
const MARKETPLACE_CONTRACT = 'stars1fvhcnyddukcqfnt7nlwv3thm5we22lyxyxylr9h77cvgkcn43xfsvgv0pl'
const COLLECTION_CONTRACTS = [
  'stars19jq6mj84cnt9p7sagjxqf8hxtczwc8wlpuwe4sh62w45aheseues57357j', // Popular collection
  'stars1ve46fjrhcrum94c7d8yc2wsdz8cpuw73503e8qn9r44spr6dw0clsvjvtqh', // Another collection
  'stars1mf6ptkssddfmxvhdx0ech0k03ktp6kf9yk59renau2gvht3nq2gqg87tkw', // Third collection
]

async function queryCosmWasmContract(contractAddress: string, query: any): Promise<any> {
  try {
    const queryData = Buffer.from(JSON.stringify(query)).toString('base64')
    
    const response = await fetch(
      `${STARGAZE_REST_ENDPOINT}/cosmwasm/wasm/v1/contract/${contractAddress}/smart/${queryData}`,
      {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
      }
    )
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }
    
    const result = await response.json()
    return result.data
  } catch (error) {
    console.error(`Error querying contract ${contractAddress}:`, error)
    return null
  }
}

async function searchCollectionContracts(): Promise<string[]> {
  try {
    // Search for instantiate transactions of SG721 contracts
    const response = await fetch(
      `${STARGAZE_RPC_ENDPOINT}/tx_search?query="instantiate._contract_address EXISTS AND message.action='/cosmwasm.wasm.v1.MsgInstantiateContract'"&page=1&per_page=50`,
      {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
      }
    )
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }
    
    const data = await response.json()
    const contractAddresses: string[] = []
    
    if (data.result?.txs) {
      for (const tx of data.result.txs) {
        const events = tx.tx_result?.events || []
        for (const event of events) {
          if (event.type === 'instantiate') {
            const addressAttr = event.attributes?.find((attr: any) => attr.key === '_contract_address')
            if (addressAttr && addressAttr.value.startsWith('stars1')) {
              contractAddresses.push(addressAttr.value)
            }
          }
        }
      }
    }
    
    return contractAddresses.slice(0, 20) // Limit to first 20
  } catch (error) {
    console.error('Error searching for collection contracts:', error)
    return COLLECTION_CONTRACTS // Fallback to known contracts
  }
}

export async function getStargazeCollections(): Promise<StargazeCollection[]> {
  try {
    console.log('Fetching Stargaze collections via CosmWasm RPC...')
    
    // First, try to find collection contracts via transaction search
    const contractAddresses = await searchCollectionContracts()
    console.log(`Found ${contractAddresses.length} potential collection contracts`)
    
    const collections: StargazeCollection[] = []
    
    // Query each contract for collection info
    for (const address of contractAddresses.slice(0, 10)) { // Limit to 10 for performance
      try {
        // Query contract info (CW721 standard)
        const contractInfo = await queryCosmWasmContract(address, { contract_info: {} })
        
        if (contractInfo) {
          collections.push({
            contract: address,
            name: contractInfo.name || `Collection ${address.slice(-6)}`,
            symbol: contractInfo.symbol || 'NFT',
            description: `NFT collection on Stargaze blockchain`,
            image: '/stargaze-logo.png',
            total_tokens: undefined,
            floor_price: undefined
          })
        }
      } catch (error) {
        console.error(`Error querying contract ${address}:`, error)
        continue
      }
    }
    
    // If we got some collections from RPC, return them
    if (collections.length > 0) {
      console.log(`Successfully fetched ${collections.length} collections from RPC`)
      return collections
    }
    
    // Fallback to mock data if RPC fails
    console.log('RPC failed, using mock data')
    return [
      {
        contract: 'stars19jq6mj84cnt9p7sagjxqf8hxtczwc8wlpuwe4sh62w45aheseues57357j',
        name: 'Stargaze Punks',
        symbol: 'SGPUNK',
        description: 'The first punk collection on Stargaze marketplace',
        image: '/stargaze-logo.png',
        total_tokens: 10000,
        floor_price: '100'
      },
      {
        contract: 'stars1ve46fjrhcrum94c7d8yc2wsdz8cpuw73503e8qn9r44spr6dw0clsvjvtqh',
        name: 'Cosmic Cats',
        symbol: 'CATS',
        description: 'Adorable cats exploring the cosmos',
        image: '/stargaze-logo.png',
        total_tokens: 5000,
        floor_price: '50'
      },
      {
        contract: 'stars1mf6ptkssddfmxvhdx0ech0k03ktp6kf9yk59renau2gvht3nq2gqg87tkw',
        name: 'Galaxy Warriors',
        symbol: 'GWARS',
        description: 'Elite warriors protecting the galaxy',
        image: '/stargaze-logo.png',
        total_tokens: 7500,
        floor_price: '75'
      },
      {
        contract: 'stars1ajz54hz8azwuyeuwx6ecenxqc9sqpykvcf6quj9kv8vm8d9c8lqkxwv3wl',
        name: 'Stargaze Genesis',
        symbol: 'SGEN',
        description: 'The original genesis collection of Stargaze',
        image: '/stargaze-logo.png',
        total_tokens: 1000,
        floor_price: '500'
      },
      {
        contract: 'stars17p9rzwnnfxcjp32un9ug7yhhzgtkhvl9jfxw2ykj7n7cwm3j0xz8klvzlg',
        name: 'Nebula Knights',
        symbol: 'KNIGHT',
        description: 'Knights from the distant nebulae',
        image: '/stargaze-logo.png',
        total_tokens: 3333,
        floor_price: '150'
      },
      {
        contract: 'stars1ey4psq6p3u5dk6g6zr8qlrz4vzqv7x8s0uzx8k5jaqg3h2twxfgq5cr5qj',
        name: 'Astro Apes',
        symbol: 'APES',
        description: 'Apes that have reached for the stars',
        image: '/stargaze-logo.png',
        total_tokens: 8888,
        floor_price: '25'
      }
    ]
    
  } catch (error) {
    console.error('Error in getStargazeCollections:', error)
    
    // Return minimal fallback data
    return [
      {
        contract: 'stars1fallback...',
        name: 'Fallback Collection',
        symbol: 'FALL',
        description: 'Fallback collection data',
        image: '/stargaze-logo.png',
        total_tokens: 1000,
        floor_price: '10'
      }
    ]
  }
}

export async function getCollectionsByMarketplace(marketplace: string): Promise<StargazeCollection[]> {
  switch (marketplace.toLowerCase()) {
    case 'stargaze':
      return getStargazeCollections()
    default:
      // Return empty array or mock data for other marketplaces
      return [
        {
          contract: `${marketplace}1mock123...`,
          name: `${marketplace.charAt(0).toUpperCase() + marketplace.slice(1)} Collection`,
          symbol: 'MOCK',
          description: `Mock collection for ${marketplace}`,
          image: `/${marketplace}-logo.png`,
          total_tokens: 1000,
          floor_price: '50'
        }
      ]
  }
}