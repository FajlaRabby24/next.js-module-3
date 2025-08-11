import { Metadata } from "next";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const id = (await params).id;

  return {
    title: `Blog post ${id}`,
    description: `This is the blog post ${id}`,
  };
}

const SingleBlog = async ({ params }: Props) => {
  const { id } = await params;
  return (
    <div>
      <h1>SingleBlog page for: {id}</h1>
    </div>
  );
};

export default SingleBlog;
