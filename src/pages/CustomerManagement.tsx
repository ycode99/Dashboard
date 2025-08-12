import React, { useState } from 'react';
import { Plus, Trash2, Mail, User, Calendar, Sparkles, Users as UsersIcon, Search } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { useCustomers } from '@/contexts/CustomerContext';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface AddCustomerFormData {
  name: string;
  email: string;
}

export default function CustomerManagement() {
  const { state, addCustomer, deleteCustomer } = useCustomers();
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState<AddCustomerFormData>({ name: '', email: '' });
  const [deleteCustomerId, setDeleteCustomerId] = useState<number | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) return;

    const customerData = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      createdAt: new Date().toISOString().split('T')[0], // YYYY-MM-DD format
    };

    await addCustomer(customerData);
    setFormData({ name: '', email: '' });
    setShowAddForm(false);
  };

  const handleDelete = async (id: number) => {
    await deleteCustomer(id);
    setDeleteCustomerId(null);
  };

  const isRecent = (createdAt: string) => {
    const customerDate = new Date(createdAt);
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    return customerDate >= sevenDaysAgo;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-info p-8  shadow-info">
        <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent"></div>
        <div className="relative flex justify-between items-start">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <UsersIcon className="w-6 h-6 animate-float" />
              </div>
              <h1 className="text-3xl font-bold">Customer Management</h1>
            </div>
            <p className="/90 text-lg">
              Comprehensive customer database with advanced management tools
            </p>
          </div>
          <Button
            onClick={() => setShowAddForm(true)}
            size="lg"
            className="bg-white/20 hover:bg-white/30 border-white/30"
          >
            <Plus className="mr-2 h-5 w-5" />
            Add Customer
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Customers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{state.customers.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Recent Additions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">
              {state.customers.filter(c => isRecent(c.createdAt)).length}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {state.loading ? (
                <span className="text-warning">Loading...</span>
              ) : state.error ? (
                <span className="text-destructive">Error</span>
              ) : (
                <span className="text-success">Active</span>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Customer Form */}
      {showAddForm && (
        <Card>
          <CardHeader>
            <CardTitle>Add New Customer</CardTitle>
            <CardDescription>Enter customer information to add them to your database</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="flex gap-2">
                <Button type="submit" disabled={state.loading}>
                  {state.loading ? 'Adding...' : 'Add Customer'}
                </Button>
                <Button type="button" variant="outline" onClick={() => setShowAddForm(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Customer List */}
      <Card>
        <CardHeader>
          <CardTitle>All Customers ({state.customers.length})</CardTitle>
          <CardDescription>View and manage your customer database</CardDescription>
        </CardHeader>
        <CardContent>
          {state.loading ? (
            <div className="text-center py-8">
              <div className="text-muted-foreground">Loading customers...</div>
            </div>
          ) : state.error ? (
            <div className="text-center py-8">
              <div className="text-destructive mb-2">Error loading customers</div>
              <div className="text-sm text-muted-foreground">{state.error}</div>
            </div>
          ) : state.customers.length === 0 ? (
            <div className="text-center py-8">
              <User className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
              <div className="text-lg font-medium mb-2">No customers yet</div>
              <div className="text-muted-foreground mb-4">Get started by adding your first customer</div>
              <Button onClick={() => setShowAddForm(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Add First Customer
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Desktop Table View */}
              <div className="hidden md:block">
                <div className="border rounded-lg overflow-hidden">
                  <div className="grid grid-cols-4 gap-4 p-4 bg-muted/50 font-medium text-sm">
                    <div>Customer</div>
                    <div>Email</div>
                    <div>Added</div>
                    <div>Actions</div>
                  </div>
                  {state.customers.map((customer) => (
                    <div key={customer.id} className="grid grid-cols-4 gap-4 p-4 border-t items-center">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                          <User className="w-4 h-4 text-primary" />
                        </div>
                        <div>
                          <div className="font-medium">{customer.name}</div>
                          {isRecent(customer.createdAt) && (
                            <Badge variant="secondary" className="text-xs mt-1">New</Badge>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-muted-foreground" />
                        {customer.email}
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        {new Date(customer.createdAt).toLocaleDateString()}
                      </div>
                      <div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setDeleteCustomerId(customer.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mobile Card View */}
              <div className="md:hidden space-y-4">
                {state.customers.map((customer) => (
                  <Card key={customer.id}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3 flex-1">
                          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                            <User className="w-5 h-5 text-primary" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <div className="font-medium truncate">{customer.name}</div>
                              {isRecent(customer.createdAt) && (
                                <Badge variant="secondary" className="text-xs">New</Badge>
                              )}
                            </div>
                            <div className="text-sm text-muted-foreground truncate mb-1">
                              {customer.email}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              Added {new Date(customer.createdAt).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setDeleteCustomerId(customer.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Delete Confirmation */}
      <AlertDialog open={deleteCustomerId !== null} onOpenChange={() => setDeleteCustomerId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Customer</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this customer? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteCustomerId && handleDelete(deleteCustomerId)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}