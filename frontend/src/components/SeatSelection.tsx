import React from 'react';
import { Seat, SeatType } from '@/types';
import { cn } from '@/utils/helpers';

interface SeatSelectionProps {
  seats: Seat[];
  selectedSeatIds: number[];
  onSeatSelect: (seatId: number) => void;
  maxSeats?: number;
}

export const SeatSelection: React.FC<SeatSelectionProps> = ({
  seats,
  selectedSeatIds,
  onSeatSelect,
  maxSeats = 9,
}) => {
  // Group seats by row
  const seatsByRow = seats.reduce((acc, seat) => {
    if (!acc[seat.row]) {
      acc[seat.row] = [];
    }
    acc[seat.row].push(seat);
    return acc;
  }, {} as Record<number, Seat[]>);

  // Sort rows and seats within each row
  const sortedRows = Object.keys(seatsByRow)
    .map(Number)
    .sort((a, b) => a - b);

  const getSeatColor = (seat: Seat): string => {
    if (seat.isBooked) {
      return 'bg-gray-400 cursor-not-allowed';
    }
    if (selectedSeatIds.includes(seat.id)) {
      return 'bg-green-500 hover:bg-green-600 text-white';
    }
    switch (seat.type) {
      case SeatType.FIRST_CLASS:
        return 'bg-purple-100 hover:bg-purple-200 border-purple-300';
      case SeatType.BUSINESS:
        return 'bg-blue-100 hover:bg-blue-200 border-blue-300';
      case SeatType.PREMIUM_ECONOMY:
        return 'bg-yellow-100 hover:bg-yellow-200 border-yellow-300';
      case SeatType.ECONOMY:
      default:
        return 'bg-gray-100 hover:bg-gray-200 border-gray-300';
    }
  };

  const handleSeatClick = (seat: Seat) => {
    if (seat.isBooked) return;

    // If selecting and already at max, don't allow
    if (!selectedSeatIds.includes(seat.id) && selectedSeatIds.length >= maxSeats) {
      alert(`You can only select up to ${maxSeats} seats`);
      return;
    }

    onSeatSelect(seat.id);
  };

  return (
    <div className="space-y-6">
      {/* Legend */}
      <div className="flex flex-wrap gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-gray-100 border border-gray-300 rounded"></div>
          <span>Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-green-500 rounded"></div>
          <span>Selected</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-gray-400 rounded"></div>
          <span>Booked</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-purple-100 border border-purple-300 rounded"></div>
          <span>First Class</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-blue-100 border border-blue-300 rounded"></div>
          <span>Business</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-yellow-100 border border-yellow-300 rounded"></div>
          <span>Premium Economy</span>
        </div>
      </div>

      {/* Seat Map */}
      <div className="bg-white border rounded-lg p-6 overflow-x-auto">
        {/* Cockpit */}
        <div className="mb-6 text-center">
          <div className="inline-block bg-gray-200 px-8 py-2 rounded-t-full border-2 border-gray-300">
            <span className="text-sm font-semibold text-gray-600">✈️ Cockpit</span>
          </div>
        </div>

        {/* Seats */}
        <div className="space-y-2">
          {sortedRows.map((row) => {
            const rowSeats = seatsByRow[row].sort((a, b) => a.col.localeCompare(b.col));
            
            return (
              <div key={row} className="flex items-center justify-center gap-2">
                {/* Row number */}
                <div className="w-8 text-center text-sm font-semibold text-gray-600">
                  {row}
                </div>

                {/* Left side seats (A, B, C) */}
                <div className="flex gap-1">
                  {rowSeats
                    .filter((seat) => ['A', 'B', 'C'].includes(seat.col))
                    .map((seat) => (
                      <button
                        key={seat.id}
                        onClick={() => handleSeatClick(seat)}
                        disabled={seat.isBooked}
                        className={cn(
                          'w-10 h-10 rounded border-2 transition-all duration-200 flex items-center justify-center text-xs font-medium',
                          getSeatColor(seat),
                          seat.isBooked && 'opacity-50'
                        )}
                        title={`Seat ${row}${seat.col} - ${seat.type} ${seat.isBooked ? '(Booked)' : ''}`}
                      >
                        {seat.col}
                      </button>
                    ))}
                </div>

                {/* Aisle */}
                <div className="w-8"></div>

                {/* Right side seats (D, E, F) */}
                <div className="flex gap-1">
                  {rowSeats
                    .filter((seat) => ['D', 'E', 'F'].includes(seat.col))
                    .map((seat) => (
                      <button
                        key={seat.id}
                        onClick={() => handleSeatClick(seat)}
                        disabled={seat.isBooked}
                        className={cn(
                          'w-10 h-10 rounded border-2 transition-all duration-200 flex items-center justify-center text-xs font-medium',
                          getSeatColor(seat),
                          seat.isBooked && 'opacity-50'
                        )}
                        title={`Seat ${row}${seat.col} - ${seat.type} ${seat.isBooked ? '(Booked)' : ''}`}
                      >
                        {seat.col}
                      </button>
                    ))}
                </div>

                {/* Row number (right side) */}
                <div className="w-8 text-center text-sm font-semibold text-gray-600">
                  {row}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected seats summary */}
      {selectedSeatIds.length > 0 && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <h4 className="font-semibold text-green-900 mb-2">
            Selected Seats ({selectedSeatIds.length})
          </h4>
          <div className="flex flex-wrap gap-2">
            {selectedSeatIds.map((seatId) => {
              const seat = seats.find((s) => s.id === seatId);
              if (!seat) return null;
              return (
                <span
                  key={seatId}
                  className="inline-flex items-center px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium"
                >
                  {seat.row}
                  {seat.col}
                  <button
                    onClick={() => onSeatSelect(seatId)}
                    className="ml-2 text-green-600 hover:text-green-800"
                  >
                    ✕
                  </button>
                </span>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
