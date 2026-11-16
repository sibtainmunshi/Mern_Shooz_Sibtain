function Container({ children, className = "" }) {
    return (
        <div className={`mx-auto max-w-[1920px] px-4 lg:px-14 ${className}`}>
            {children}
        </div>
    )
}
export default Container