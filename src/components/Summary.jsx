export default function Summary({itemsCount,WatchedCount,UnWatchedCount}){
    return(
        <div className="summaryWrap">
            <div className="summary">
                <SummaryCard label="Total Movies" value={itemsCount}/>
                <SummaryCard label="Watched Count" value={WatchedCount}/>
                <SummaryCard label="Uwatched Count" value={UnWatchedCount}/>
            </div>
        </div>
    ) 
}
function SummaryCard({ label, value }) {
    return (
      <div className="summaryCard">
        <div className="summaryLabel">{label}</div>
        <div className="summaryValue">{value}</div>
      </div>
    );
  }