export type GasDataType = {
    address: string;
    average_gas_price: string | null;
    created_at: string;
    currency: string;
    currency_usd_price: string;
    failed_gas_fee_total: string | null;
    failed_gas_used: string | null;
    failed_transactions_count: string | null;
    fees_updated: string | null;
    gas_fee_usd_value: string | null;
    last_checked: string | null;
    max_gas_price: string | null;
    min_gas_price: string | null;
    symbol: string;
    total_gas_fee: string | null;
    total_gas_used: string | null;
    transactions_count: string | null;
    updated_at: string | null;
  };
  
  export const GasDataTypeDefault = {
    address: '',
    average_gas_price: null,
    created_at: '',
    currency: '',
    currency_usd_price: '',
    failed_gas_fee_total: null,
    failed_gas_used: null,
    failed_transactions_count: null,
    fees_updated: null,
    gas_fee_usd_value: null,
    last_checked: null,
    max_gas_price: null,
    min_gas_price: null,
    symbol: '',
    total_gas_fee: null,
    total_gas_used: null,
    transactions_count: null,
    updated_at: null,
  };