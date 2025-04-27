import { FC, useEffect } from "react";
import "../sass/main.scss";

type ImgBorderProps = {
  img: string;
  borderWidth: string | number;
  borderHeight: string | number;
  borderRadius: string | number;
  borderThickness?: string | number;
  borderColor?: string | number;
  imageMargin?: string | number;
};

export const ImageWithBorder: FC<ImgBorderProps> = ({
  img,
  borderWidth,
  borderHeight,
  borderRadius,
}: ImgBorderProps): JSX.Element => {
  useEffect(() => {
    // disable outer border
    document.documentElement.style.setProperty("--border-thickness", "0px");
    document.documentElement.style.setProperty("--image-margin", "0px");
    document.documentElement.style.setProperty("--border-color", "red"); // same as pg background

    // set required height and width
    document.documentElement.style.setProperty("--border-width", borderWidth as string);
    document.documentElement.style.setProperty("--border-height", borderHeight as string);
    document.documentElement.style.setProperty("--border-radius", borderRadius as string);
  }, []);

  return (
    <div
      className="border"
    >
      <div className="circle1" />
      <div className="circle2" />
      <div className="circle3" />
      <div className="circle4" />

      <div className="inner-border">
        <div className="inner-circle1" />
        <div className="inner-circle2" />
        <div className="inner-circle3" />
        <div className="inner-circle4" />

        <div
          className="image"
          style={{
            backgroundImage: `url(${img})`,
            backgroundSize: "cover",
          }}
        >
          <div className="image-circle1" />
          <div className="image-circle2" />
          <div className="image-circle3" />
          <div className="image-circle4" />
        </div>
      </div>
    </div>
  );
};