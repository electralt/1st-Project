import {NextResponse} from 'next/server';
import type {NextRequest}  from 'next/server';
import {get} from '@vercel/edge-config';

export async function middleware( req: NextRequest){
    const url = req.nextUrl.clone();
    try{
        const config = (await get('ab_test_config')) as  {
            variantA: number;
            variantB: number
           
        };
        const randomWeight = Math.random()*100;
        if(randomWeight < config.variantA){
            url.pathname = '/variant-a';
        }
        else{
            url.pathname = '/variant-b'
        }
        return NextResponse.rewrite(url);
    }catch(error){
        url.pathname = '/variant-a';
        return NextRequest.rewrite(url);
    }
}
export const config = {
    matcher : '/'
};