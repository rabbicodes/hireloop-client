'use client'

import { Ijobs } from "@/app/type/JobsType";
import { useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

const HandleApplyButton = ({job}:{job:Ijobs}) => {
    const router = useRouter()
    const {data:session} = useSession()
    const user = session?.user
    const handleApply=()=>{
        if(!user){
            router.push(`/sign-in?redirectTo=/browse-jobs/${job._id}`)
            return
        }

    }
    return (
        <div>
            <button onClick={handleApply} className="rounded-md bg-white px-4 py-2 text-sm font-medium text-black transition hover:bg-gray-200">
              Apply Now
            </button>
        </div>
    );
};

export default HandleApplyButton;