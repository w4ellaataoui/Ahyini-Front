import { IconProps } from "../../helpers/interfaces";

function RightChevron(props: IconProps) {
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
        d="M1.931,22.107a1.916,1.916,0,0,1-1.369-.568,1.949,1.949,0,0,1,0-2.738l7.75-7.75L.562,3.3A1.936,1.936,0,0,1,3.3.562l9.119,9.119a1.949,1.949,0,0,1,0,2.738L3.3,21.539A1.916,1.916,0,0,1,1.931,22.107Z"
        fill="#fff"
      />
    </svg>
  );
}

export default RightChevron;
