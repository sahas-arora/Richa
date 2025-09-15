import richa_logo from "../../public/RichaGoyalSikri.svg";
import { HoveredButton } from "./HoveredButton";
import useWindowDimensions from "../hooks/useWindowDimensions";

export const SuccessModal = ({ onClose }) => {
    const { width } = useWindowDimensions();

    return (
        <div className="success-modal-overlay">
            <div className="success-modal">
                <div className="success-modal-content">
                    <p>Thank you for your query.</p>
                    <p>Richa will reach out to you shortly.</p>
                </div>
                <img src={richa_logo} alt="Richa Goyal Sikri" />
                <div style={{
                    width: "90%",
                    margin: width > 600 ? "-1.5rem auto 2rem auto" : "1rem auto",
                    padding: "1rem 0 2rem 0",
                    display: "flex",
                    justifyContent: "center",
                }}>
                    <HoveredButton
                        onClick={onClose}
                        buttonStyle={{
                            fontSize: width < 600 ? "1.2rem" : "1.5rem",
                        }}
                        text="CLOSE"
                        initialTextPosition="center"
                        borderWidth="14rem"
                        borderHeight="3rem"
                        textStyle={{
                            textAlign: "center",
                            fontSize: width < 600 ? "1.5rem" : "1.5rem",
                            color: "#C9B083",
                            height: "3rem",
                        }}
                    />
                </div>

            </div>
        </div>
    );
};