import { getWorkspaces } from "@/features/auth/actions";
import { SignUpCard } from "@/features/auth/components/sign-up-card";
import { redirect } from "next/navigation";

const SignUpPage = async () => {
    const user = await getWorkspaces();
    if(user) {
        redirect("/");
    }
    return <SignUpCard />;
};

export default SignUpPage;