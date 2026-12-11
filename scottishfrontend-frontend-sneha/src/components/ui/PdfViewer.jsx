import { useAdmissionPage } from "../../hooks/useAdmissionPage";
import PageState from "../../components/ui/PageState";

export default function CustomPdfViewer({ pdfUrl, title }) {
  const { data, isLoading, error, refetch } =
    useAdmissionPage();

  const pageData = data?.data?.feeStructure;

  // Use prop if passed, otherwise use API PDF
  const pdf = pdfUrl || pageData?.pdf;
  const pdfTitle = title || pageData?.title;

  return (
    <PageState
      loading={isLoading}
      error={error}
      onRetry={refetch}
    >
      <div className="custom-pdf-viewer container-fluid p-0">
        <div className="row g-0 h-100">
          <div className="col">
            <div className="pdf-content">
              <div className="pdf-body">
                <iframe
                  src={pdf}
                  title={pdfTitle}
                  width="100%"
                  height="800"
                  style={{ border: "none" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageState>
  );
}
