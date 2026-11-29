import { getCurrent } from "@/features/auth/actions";
import { redirect } from "next/navigation";

export default async function Home() {
  const user = await getCurrent();
  if(!user){ 
    redirect("/sign-in");
  }

  // TODO: 工作区功能待完成，暂时注释
  // const workspaces = await getWorkspaces();
  // if(workspaces.total === 0){
  //   redirect("/workspaces/create");
  // } else {
  //   redirect(`/workspaces/${workspaces.documents[0].$id}`);
  // }
  
  return (
    <div className="flex flex-col items-center justify-center h-full">
      <h1 className="text-3xl font-bold mb-4">欢迎回来，{user.name}!</h1>
      <p className="text-muted-foreground">这是主页，工作区功能正在开发中...</p>
    </div>
  )
}