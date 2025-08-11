const SingleBlog = ({ params }: { params: { id: string } }) => {
  const { id } = params;
  return (
    <div>
      <h1>SingleBlog page for: {id}</h1>
    </div>
  );
};

export default SingleBlog;
