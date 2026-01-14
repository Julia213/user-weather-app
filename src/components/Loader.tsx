const Loader = ({ text = "Loading..." }: { text?: string }) => (
  <p style={{ opacity: 0.8 }}>{text}</p>
);

export default Loader;
