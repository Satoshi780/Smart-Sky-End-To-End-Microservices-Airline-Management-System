import React, { useState, useEffect } from 'react';
import { flightService } from '@/services';
import { Card, CardBody, CardHeader, Loading, Button } from '@/components/common';
import { Plane, Plus, Edit, Trash2 } from 'lucide-react';
import { Airplane } from '@/types';

export const ManageAirplanes: React.FC = () => {
  const [airplanes, setAirplanes] = useState<Airplane[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingAirplane, setEditingAirplane] = useState<Airplane | null>(null);
  const [formData, setFormData] = useState({
    modelNumber: '',
    capacity: '',
  });

  useEffect(() => {
    loadAirplanes();
  }, []);

  const loadAirplanes = async () => {
    try {
      setLoading(true);
      const response = await flightService.getAllAirplanes();
      setAirplanes(response.data);
    } catch (err) {
      setError('Failed to load airplanes');
      console.error('Error loading airplanes:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const data = {
        modelNumber: formData.modelNumber,
        capacity: parseInt(formData.capacity),
      };

      if (editingAirplane) {
        await flightService.updateAirplane(editingAirplane.id, data);
      } else {
        await flightService.createAirplane(data);
      }
      resetForm();
      loadAirplanes();
    } catch (err) {
      alert('Failed to save airplane');
      console.error('Error saving airplane:', err);
    }
  };

  const handleEdit = (airplane: Airplane) => {
    setEditingAirplane(airplane);
    setFormData({
      modelNumber: airplane.modelNumber,
      capacity: airplane.capacity.toString(),
    });
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this airplane?')) return;

    try {
      await flightService.deleteAirplane(id);
      setAirplanes(airplanes.filter(a => a.id !== id));
    } catch (err) {
      alert('Failed to delete airplane');
      console.error('Error deleting airplane:', err);
    }
  };

  const resetForm = () => {
    setShowForm(false);
    setEditingAirplane(null);
    setFormData({ modelNumber: '', capacity: '' });
  };

  if (loading) {
    return <Loading fullScreen />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold flex items-center">
          <Plane className="mr-3 h-8 w-8 text-primary-600" />
          Manage Airplanes
        </h1>
        {!showForm && (
          <Button onClick={() => setShowForm(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add New Airplane
          </Button>
        )}
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {showForm && (
        <Card className="mb-6">
          <CardHeader>
            <h2 className="text-xl font-semibold">
              {editingAirplane ? 'Edit Airplane' : 'Add New Airplane'}
            </h2>
          </CardHeader>
          <CardBody>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Model Number
                  </label>
                  <input
                    type="text"
                    value={formData.modelNumber}
                    onChange={(e) => setFormData({ ...formData, modelNumber: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                    placeholder="Boeing 737-800"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Capacity
                  </label>
                  <input
                    type="number"
                    value={formData.capacity}
                    onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500"
                    placeholder="180"
                    min="1"
                    required
                  />
                </div>
              </div>
              <div className="flex space-x-2">
                <Button type="submit">
                  {editingAirplane ? 'Update Airplane' : 'Create Airplane'}
                </Button>
                <Button type="button" variant="outline" onClick={resetForm}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardBody>
        </Card>
      )}

      <Card>
        <CardHeader>
          <h2 className="text-xl font-semibold">All Airplanes ({airplanes.length})</h2>
        </CardHeader>
        <CardBody>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Model Number
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Capacity
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Created At
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {airplanes.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                      No airplanes found. Add your first airplane to get started.
                    </td>
                  </tr>
                ) : (
                  airplanes.map((airplane) => (
                    <tr key={airplane.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {airplane.id}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          {airplane.modelNumber}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {airplane.capacity} passengers
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(airplane.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex justify-end space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEdit(airplane)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleDelete(airplane.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>
    </div>
  );
};
