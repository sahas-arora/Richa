import { FC, useEffect } from "react";

import '../sass/base/images.scss';

type ImgBorderProps = {
  borderWidth: string | number;
  borderHeight: string | number;
  borderRadius: string | number;
  borderThickness?: string | number;
  borderColor?: string | number;
  imageMargin?: string | number;
  children?: React.ReactNode;
  disableBorder?: boolean;
  style?: React.CSSProperties;
  className?: string;
  ref?: any;
};

export const ImageWithBorder: FC<ImgBorderProps> = ({
  borderWidth,
  borderHeight,
  borderRadius,
  children,
  disableBorder = false,
  style,
  className = "",
  ref,
}: ImgBorderProps): JSX.Element => {
  const circleArray = Array.from({ length: 4 }, (_, i) => i + 1);

  useEffect(() => {
    if (disableBorder) {
      // disable outer border
      document.documentElement.style.setProperty("--border-thickness", "0px");
      document.documentElement.style.setProperty("--image-margin", "0px");
      document.documentElement.style.setProperty("--border-color", "red"); // same as pg background
    }

    // set required height and width
    document.documentElement.style.setProperty(
      "--border-width",
      borderWidth as string
    );
    document.documentElement.style.setProperty(
      "--border-height",
      borderHeight as string
    );
    document.documentElement.style.setProperty(
      "--border-radius",
      borderRadius as string
    );
  }, []);

  return (
    <div className={`border ${className}`} style={style ?? {}} ref={ref}>
      {circleArray.map((item) => (
        <div className={`circle${item}`} />
      ))}

      <div className="inner-border">
        {circleArray.map((item) => (
          <>
            <div className={`inner-circle${item}`} />
            <div className={`image-circle${item}`} />
          </>
        ))}

        {children}
      </div>
    </div>
  );
};
