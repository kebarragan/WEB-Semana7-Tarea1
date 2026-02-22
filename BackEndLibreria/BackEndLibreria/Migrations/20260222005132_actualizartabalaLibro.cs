using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace BackEndLibreria.Migrations
{
    /// <inheritdoc />
    public partial class actualizartabalaLibro : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "IVA",
                table: "Cliente",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "precio_unitario",
                table: "Cliente",
                type: "int",
                nullable: false,
                defaultValue: 0);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "IVA",
                table: "Cliente");

            migrationBuilder.DropColumn(
                name: "precio_unitario",
                table: "Cliente");
        }
    }
}
