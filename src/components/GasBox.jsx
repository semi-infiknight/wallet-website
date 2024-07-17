import { ethers } from "ethers";

const GasBox = ({ keyProp, gasDetails }) => {
  return (
    <div className="rounded-lg p-2 md:p-4 border-y border-y-[#a66cff] bg-zinc-900 ">
      <p className="uppercase text-xl text-center md:text-2xl lg:text-3xl font-semibold">
        {keyProp}
      </p>
      <div className="flex flex-col gap-2 mt-4 md:mt-6">
        <div className="flex gap-2 md:gap-4 text-center">
          <div className="flex flex-col  gap-2  justify-between w-full border border-zinc-700 rounded-2xl p-3">
            <p className="mt-2 text-lg md:text-xl lg:text-2xl text-center font-bold">
              {gasDetails.transactions_count}
            </p>
            <p className="text-sm text-neutral-400">Transactions</p>
          </div>
          <div className="flex flex-col  gap-2 justify-between  w-full border border-zinc-700 rounded-2xl p-3">
            <p className="mt-2 text-lg md:text-xl lg:text-2xl text-center font-bold">
              $ {gasDetails.gas_fee_usd_value}
            </p>
            <p className="text-sm whitespace-nowrap text-neutral-400">
              Total gas spent in USD
            </p>
          </div>
        </div>

        <div className="mt-3 md:mt-4 border border-zinc-700 rounded-2xl p-3 text-neutral-400 text-center">
          <p className="text-sm">
            Total gas fee spent in {gasDetails.currency}
          </p>
          <p className="mt-1 font-semibold text-lg">
            {ethers.utils.formatEther(`${gasDetails.total_gas_fee}`)}&nbsp;
            {gasDetails.currency.toLowerCase()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default GasBox;
