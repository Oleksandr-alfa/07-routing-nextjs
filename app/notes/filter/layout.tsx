

type LayoutProps = {
    sidebar: React.ReactNode;
  children: React.ReactNode;
};

const NotesLayout = ({ sidebar, children }: LayoutProps) => {
  return (
      <section>
          <div>{sidebar}</div>
      <div>{children}</div>
    </section>
  );
};

export default NotesLayout;
