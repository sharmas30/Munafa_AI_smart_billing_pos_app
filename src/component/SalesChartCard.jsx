const SalesChartCard = ({ title, children }) => {
  return (
    <div className="rounded-xl shadow-md p-5">
      {title && (
        <h2 className="text-lg font-semibold mb-4">{title}</h2>
      )}
      {children}
    </div>
  );
}

export default SalesChartCard