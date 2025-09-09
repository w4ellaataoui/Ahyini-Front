import React from "react";
import { withTranslation } from "react-i18next";
type MyState = {
  // using `interface` is also ok
  hasError: boolean;
};
class ErrorBoundary extends React.Component<any, MyState> {
  state: MyState = {
    hasError: false,
  };
  constructor(props: any) {
    super(props);
  }

  static getDerivedStateFromError(error: any) {
    console.log("errroooor", error);
    // Update state so the next render will show the fallback UI.
    return { hasError: true };
  }

  componentDidCatch(error: any, errorInfo: any) {
    console.log(error, errorInfo);
    // You can also log the error to an error reporting service
  }

  render() {
    if (this.state.hasError) {
      // You can render any custom fallback UI
      return <p className="noData"> {this.props.t("gameNotFound")}</p>;
    }
    return this.props.children;
  }
}
export default withTranslation()(ErrorBoundary);
