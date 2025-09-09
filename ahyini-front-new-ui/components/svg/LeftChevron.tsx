import { IconProps } from "../../helpers/interfaces";

function LeftChevron(props: IconProps) {
  const { width, height } = props;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 12.981 22.107"
    >
      <path
        id="Vector"
        d="M11.05,22.107a1.916,1.916,0,0,0,1.369-.568,1.949,1.949,0,0,0,0-2.738l-7.75-7.75,7.75-7.75A1.936,1.936,0,0,0,9.681.562L.562,9.681a1.949,1.949,0,0,0,0,2.738l9.119,9.119A1.916,1.916,0,0,0,11.05,22.107Z"
        fill="#fff"
      />
    </svg>
  );
}

export default LeftChevron;
