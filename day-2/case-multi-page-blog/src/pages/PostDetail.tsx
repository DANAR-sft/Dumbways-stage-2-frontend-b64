import { useParams } from "react-router";
import { postData } from "./Post";

export function PostDetail() {
  const { id } = useParams();

  const dataId = postData.find((postData) => postData.id === Number(id));

  return (
    <>
      <div className="display-flex flex-col justify-center text-center mx-auto w-100 border rounded-md p-10">
        <h1>ini adalah halaman ke {dataId?.id}</h1>
        <h2>{dataId?.name}</h2>
        <p>{dataId?.description}</p>
      </div>
    </>
  );
}
