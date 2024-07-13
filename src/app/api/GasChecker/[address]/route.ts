import { NextResponse } from "next/server";
import { GAS_CHECKER_API } from "../../../../utils/constant";
import { externalAxiosGet } from "../../../../services/axios";

export const GET = async (_: Request, context: any) => {
  try {
    const { params } = context;
    const { address } = params;

    const result = await externalAxiosGet(
      `${GAS_CHECKER_API}?address=${address}`
    );

    return NextResponse.json(result.data);
  } catch (e) {
    return NextResponse.error();
  }
};
