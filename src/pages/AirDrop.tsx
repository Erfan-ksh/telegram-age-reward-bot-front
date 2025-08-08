import Stepper from "awesome-react-stepper";
import { Icons } from "../components/icons";
import { TonConnectButton, useTonWallet } from "@tonconnect/ui-react";
import check from "../assets/checked.png"

function AirDrop() {
    const wallet = useTonWallet()


    return (
        <div className="h-full bg-white p-4 pb-24 text-black overflow-auto no-scrollbar">
            <div className="flex justify-center items-center gap-1 flex-col">
                <h1 className="text-2xl">
                    Airdrop
                </h1>
                <span className="text-base">
                    Eligibility Steps
                </span>
            </div>
            <div className="flex justify-center items-center mt-2 mb-6">
                {wallet !== null ?
                    <img src={check} alt="checked" />
                    :
                    <Icons.close />
                }
            </div>
            <p className="text-lg mb-4">How it works:</p>
            <Stepper submitBtn={<div></div>}>
                <div className="max-h-screen overflow-auto p-4 my-4 flex justify-start items-center flex-col text-center gap-4">
                    <h2 className="text-xl">Complete the tasks</h2>
                    <p>
                        Unlock exclusive rewards by completing all the tasks!

                        Join our growing community,
                        follow us to stay updated on the latest news,
                        and refer your friends to spread the word.

                        Each step brings you closer to special bonuses—don't miss out!
                    </p>
                </div>
                <div className="max-h-screen overflow-auto p-4 my-4 flex justify-start items-center flex-col text-center gap-4">
                    <h2 className="text-xl">Complete all AXO Tasks to become eligible for Airdrop</h2>
                    <p>
                        Unlock exclusive rewards by completing all the tasks!

                        Join our growing community,
                        follow us to stay updated on the latest news,
                        and refer your friends to spread the word.

                        Each step brings you closer to special bonuses—don't miss out
                    </p>
                </div>
                <div className="max-h-screen overflow-auto p-4 my-4 flex justify-start items-center flex-col text-center gap-4">
                    <h2 className="text-xl">Connect Wallet</h2>
                    {wallet !== null ?
                        <p>
                            Based on the steps you took your account is Now Considered Eligible for AXO Airdrop ✅
                        </p>  
                    :
                        <p>
                            Connect your Wallet to the app and if you have done all the tasks plus Wallet connection you will become eligible
                        </p>
                    }
                    <TonConnectButton />
                </div>
            </Stepper>
        </div>
    );
}

export default AirDrop