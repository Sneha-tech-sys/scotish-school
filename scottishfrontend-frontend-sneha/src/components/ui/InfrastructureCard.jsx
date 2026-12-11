const InfrastructureCard = ({ icon, fadeIcon, hoverImage, title, description }) => {
    return (
        <div className='infraCard d-flex flex-column align-items-start justify-content-between p-3 position-relative overflow-hidden'>
            <div className="icon p-2">
                <img src={icon} className='img w-100 h-100 object-fit-cover' alt="Infrastructure" />
            </div>
            <span className='fadeIcon position-absolute end-0 top-0'>
                <img src={icon} className='img-100 h-100 object-fit-cover' alt="Infrastructure" />
            </span>
            <div className="content h-50">
                <h3 className="fs-5" dangerouslySetInnerHTML={{ __html: title }} />
                <p className='mb-0' dangerouslySetInnerHTML={{ __html: description }}></p>
            </div>
            <div className="hoverlayer">
                <img src={hoverImage} className='img w-100 h-100 object-fit-cover' alt="Infrastructure" />
            </div>
        </div>
    )
}

export default InfrastructureCard
