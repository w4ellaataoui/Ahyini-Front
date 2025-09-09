import Footer from "../Footer";
import Header from "../Header";

export default function Layout({ children }: { children: any }) {
  return (
    <div>
      <Header></Header>
      <div className="content">{children}</div>
      <Footer></Footer>
    </div>
  );
}
