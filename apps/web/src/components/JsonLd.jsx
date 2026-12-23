/** Server-rendered <script type="application/ld+json"> block. Escapes "<" so content cannot break out. */
export const JsonLd = ({ data }) => {
  if (!data) return null;
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
};

export default JsonLd;
