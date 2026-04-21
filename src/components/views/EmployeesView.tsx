export function EmployeesView() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Employees</h1>
      <p className="text-muted-foreground mb-6">Gestiona los empleados</p>
      <div className="bg-card border border-muted rounded-lg p-4">
        <p className="text-sm text-muted-foreground">No hay empleados registrados</p>
      </div>
    </div>
  );
}
