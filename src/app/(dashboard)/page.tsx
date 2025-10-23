import { getWorkspaces } from "@/features/auth/actions";
import { redirect } from "next/navigation";

export default async function Home() {
  const user = await getWorkspaces();
  if(!user){ 
    redirect("/sign-up");
  }

  const workspaces = await getWorkspaces();
  if(workspaces.total === 0){
    redirect("/workspaces/create");
  } else {
    redirect(`/workspaces/${workspaces.documents[0].$id}`);
  }
  return (
    <div>
      home page
    </div>
  )
}