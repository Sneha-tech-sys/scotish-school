import { useId } from "react";
import { GoPlus } from "react-icons/go";
import { PiMinusBold } from "react-icons/pi";

const Accordion = ({
  items,
  data,
  defaultOpenIndex = 0,
  accordionId,
  className = "",
  allowMultiple = false,
}) => {
  const generatedId = useId().replace(/:/g, "");
  const parentId = accordionId ?? `accordion-${generatedId}`;
  const faqItems = items ?? data ?? [];

  if (!faqItems.length) {
    return null;
  }

  return (
    <div
      className={`accordion custom-accordion ${className}`.trim()}
      id={parentId}
    >
      {faqItems.map((item, index) => {
        const itemId = item.id ?? index + 1;
        const collapseId = `collapse-${parentId}-${itemId}`;
        const isOpen = defaultOpenIndex === index;

        return (
          <div className="accordion-item" key={itemId}>
            <h2 className="accordion-header">
              <button
                className={`accordion-button d-flex justify-content-between ${isOpen ? "" : "collapsed"}`}
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#${collapseId}`}
                aria-expanded={isOpen}
                aria-controls={collapseId}
              >
                <span>
                  <span className="pe-2">Q. {item.id}</span>
                  {item.question}
                </span>
                <span className="custom-icon" aria-hidden="true">
                  <GoPlus />
                  <PiMinusBold />
                </span>
              </button>
            </h2>

            <div
              id={collapseId}
              className={`accordion-collapse collapse ${isOpen ? "show" : ""}`}
              {...(!allowMultiple && { "data-bs-parent": `#${parentId}` })}
            >
              <div className="accordion-body d-flex">
                <span className="pe-2 fw-semibold">A.</span>

                {item.list ? (
                  <>
                    <p>{item.answer}</p>

                    <ul className="ps-4">
                      {item.list.map((listItem, i) => (
                        <li key={i}>{listItem}</li>
                      ))}
                    </ul>

                    {item.para && <p>{item.para}</p>}
                  </>
                ) : (
                  <p dangerouslySetInnerHTML={{ __html: item.answer }} />
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Accordion;
