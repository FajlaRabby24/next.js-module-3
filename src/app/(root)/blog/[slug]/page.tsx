type PageProps = {
  params: { slug: string };
  searchParams: { [key: string]: string | string[] | undefined };
};

const SingleBlogPage = async ({ params, searchParams }: PageProps) => {
  const { slug } = await params;
  const resolveSearchParams = await searchParams;
  return (
    <div>
      <h1>Single blog page: {slug}</h1>
      <ul>
        {Object.entries(resolveSearchParams).map(([key, value]) => (
          <li key={key}>
            {key} : {Array.isArray(value) ? value.join(",") : value}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SingleBlogPage;
