export function PaymentsView() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Payments</h1>
      <p className="text-muted-foreground mb-6">Gestiona los pagos</p>
      <div className="bg-card border border-muted rounded-lg p-4">
        <p className="text-sm text-muted-foreground">No hay pagos registrados</p>
      </div>
    </div>
  );
}
