export default function Pagination({ links }) {
    return (
        <div className="mt-4 flex space-x-1">
            {links.map((link, index) => (
                <button
                    key={index}
                    disabled={link.url === null}
                    onClick={() => {
                        if (link.url) window.location.href = link.url;
                    }}
                    className={
                        "px-3 py-1 border rounded " +
                        (link.active
                            ? "bg-blue-600 text-white"
                            : "bg-white text-gray-700 hover:bg-gray-100")
                    }
                    dangerouslySetInnerHTML={{ __html: link.label }}
                />
            ))}
        </div>
    );
}
