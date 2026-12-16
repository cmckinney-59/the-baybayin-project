import { useEffect } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAlphabet } from "../../contexts/AlphabetContext";
import { WordsDictionaryProvider } from "../../contexts/WordsDictionaryContext.tsx";
import AlphabetPicker from "../../components/AlphabetPicker/AlphabetPicker";
import Transliterator from "../../components/Transliterator/Transliterator.tsx";
import { alphabetNameToRouteSegment } from "../../data/ALPHABETS_DATA";
import PageTitle from "../../components/PageTitle/PageTitle.tsx";
import "./TransliteratorPage.css";

export default function TransliteratorPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { currentAlphabet, setCurrentAlphabet } = useAlphabet();

  // Keep How-to outlet mounted: nav to /transliterator drops the alphabet
  // segment, but context still has the selection.
  useEffect(() => {
    if (!currentAlphabet) return;
    if (location.pathname !== "/transliterator") return;
    navigate(
      `/transliterator/${alphabetNameToRouteSegment(currentAlphabet)}`,
      { replace: true },
    );
  }, [currentAlphabet, location.pathname, navigate]);

  const handleClick = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedAlphabet = event.target.value;
    setCurrentAlphabet(selectedAlphabet);

    if (!selectedAlphabet) {
      navigate("/transliterator");
      return;
    }

    navigate(`/transliterator/${alphabetNameToRouteSegment(selectedAlphabet)}`);
  };

  const hasFontPicker =
    currentAlphabet === "Aurebesh" ||
    currentAlphabet === "Baybayin" ||
    currentAlphabet === "Deseret";

  return (
    <WordsDictionaryProvider>
      <div className="transliteratorPage">
        <PageTitle title="Transliterator" />
        <p className="transliterator-intro">
          Choose a writing system, type below, and read the live transliteration.
        </p>
        <div
          className={`transliterator-controls${
            hasFontPicker ? " has-font" : ""
          }`}
        >
          <AlphabetPicker
            selectedAlphabet={currentAlphabet}
            handleClick={handleClick}
          />
          {currentAlphabet ? (
            <Transliterator currentAlphabet={currentAlphabet} />
          ) : (
            <div className="transliterator-empty" role="status">
              <p>
                Select a writing system above to start transliterating. Baybayin
                is a good place to begin.
              </p>
              <button
                type="button"
                className="transliterator-empty-cta"
                onClick={() => {
                  setCurrentAlphabet("Baybayin");
                  navigate("/transliterator/baybayin");
                }}
              >
                Start with Baybayin
              </button>
            </div>
          )}
        </div>
        {currentAlphabet ? <Outlet /> : null}
      </div>
    </WordsDictionaryProvider>
  );
}
