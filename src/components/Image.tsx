
import "../sass/main.scss";

export const ImageWithBorder = ({ img, style, height }: { img: string; style: React.CSSProperties; height: string }) : JSX.Element => {

    return (
        <div style={style ? style : { alignItems: "flex-start" }} className="border">
            <div className="circle1" />
            <div className="circle2" />
            <div className="circle3" />
            <div className="circle4" />

            <div className="inner-border">
                <div className="inner-circle1" />
                <div className="inner-circle2" />
                <div className="inner-circle3" />
                <div className="inner-circle4" />

                <div className="image" style={{
                    backgroundImage: `url(${img})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    height: height ? height : "100%"
                }}>
                    <div className="image-circle1" />
                    <div className="image-circle2" />
                    <div className="image-circle3" />
                    <div className="image-circle4" />
                </div>

            </div>
        </div>
    )
}