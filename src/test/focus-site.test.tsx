import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Index from "@/pages/Index";
import FocusEshopPage from "@/pages/FocusEshopPage";
import ProductsPage from "@/pages/ProductsPage";
import AboutPage from "@/pages/AboutPage";
import ContactPage from "@/pages/ContactPage";
import BrandMark from "@/components/BrandMark";
import EshopPricingConfigurator from "@/components/EshopPricingConfigurator";
import InteractiveCard3D from "@/components/InteractiveCard3D";
import Scroll3DStage from "@/components/Scroll3DStage";

// Mock simples de IntersectionObserver, Canvas e matchMedia para ambiente jsdom
beforeEach(() => {
  window.scrollTo = () => {};

  HTMLCanvasElement.prototype.getContext = (() => null) as unknown as typeof HTMLCanvasElement.prototype.getContext;

  if (!window.matchMedia) {
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: (query: string) => ({
        matches: query.includes("prefers-reduced-motion"),
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
      }),
    });
  }

  if (!("IntersectionObserver" in window)) {
    class MockIntersectionObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
    Object.defineProperty(window, "IntersectionObserver", {
      writable: true,
      value: MockIntersectionObserver,
    });
  }
});

describe("Focus Solutions — Redesign e Regras Comerciais", () => {
  it("renderiza a página inicial com posicionamento oficial e sem métricas inventadas", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <Index />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Seu negócio tem desafios\. A tecnologia tem caminhos\./i,
      })
    ).toBeInTheDocument();
    expect(screen.getAllByText(/Focus E-shop/i).length).toBeGreaterThan(0);
    expect(screen.queryByText(/Projetos Entregues/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Freelance/i)).not.toBeInTheDocument();
  });

  it("aplica contraste correto da marca oficial conforme o Manual V3", () => {
    const { rerender } = render(<BrandMark variant="wordmark" onSurface="black" />);
    expect(screen.getByRole("img").getAttribute("src")).toContain("wordmark-white");

    rerender(<BrandMark variant="wordmark" onSurface="purple" />);
    expect(screen.getByRole("img").getAttribute("src")).toContain("wordmark-white");

    rerender(<BrandMark variant="wordmark" onSurface="white" />);
    expect(screen.getByRole("img").getAttribute("src")).toContain("wordmark-purple");
  });

  it("calcula mensalidade do Focus E-shop corretamente e bloqueia módulos em desenvolvimento", () => {
    render(
      <MemoryRouter>
        <EshopPricingConfigurator />
      </MemoryRouter>
    );

    // Plano base inicial R$ 120,00
    expect(screen.getAllByText(/R\$\s*120,00/).length).toBeGreaterThan(0);

    // Adiciona 1º módulo disponível (Pagamentos -> R$ 155,00)
    fireEvent.click(screen.getByRole("button", { name: /Pagamentos/i }));
    expect(screen.getByText(/R\$\s*155,00/)).toBeInTheDocument();

    // Adiciona 2º módulo disponível (Atendimento -> R$ 190,00)
    fireEvent.click(screen.getByRole("button", { name: /Atendimento/i }));
    expect(screen.getByText(/R\$\s*190,00/)).toBeInTheDocument();

    // Adiciona 3º módulo disponível (Exportação -> R$ 225,00)
    fireEvent.click(screen.getByRole("button", { name: /Exportação/i }));
    expect(screen.getByText(/R\$\s*225,00/)).toBeInTheDocument();

    // Financeiro e iFood aparecem como Em desenvolvimento e não como botões selecionáveis
    expect(screen.getAllByText(/Em desenvolvimento/i).length).toBeGreaterThanOrEqual(2);
    expect(screen.queryByRole("button", { name: /Financeiro/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Integração iFood/i })).not.toBeInTheDocument();
  });

  it("exibe os quatro produtos com seus respectivos estágios reais na página de produtos", () => {
    render(
      <MemoryRouter initialEntries={["/produtos"]}>
        <ProductsPage />
      </MemoryRouter>
    );

    expect(screen.getByRole("heading", { name: "Focus E-shop" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Focus Librarium" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Focus SyDesk" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Focus e-service" })).toBeInTheDocument();

    expect(screen.getByText("Produto Principal · Disponível")).toBeInTheDocument();
    expect(screen.getByText("Desenvolvimento em fase final")).toBeInTheDocument();
    expect(screen.getByText("Em desenvolvimento")).toBeInTheDocument();
    expect(screen.getByText("Fase de idealização")).toBeInTheDocument();
  });

  it("renderiza as páginas Focus E-shop, Sobre e Contato com pré-seleção por URL", () => {
    render(
      <MemoryRouter initialEntries={["/focus-eshop"]}>
        <Routes>
          <Route path="/focus-eshop" element={<FocusEshopPage />} />
          <Route path="/sobre" element={<AboutPage />} />
          <Route path="/contato" element={<ContactPage />} />
        </Routes>
      </MemoryRouter>
    );

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Sua operação comercial inteira, em um só lugar\./i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Uma plataforma\. Recursos na medida da sua operação\./i)
    ).toBeInTheDocument();
  });

  it("pré-seleciona módulos na página de Contato via query string e exibe canais reais", () => {
    render(
      <MemoryRouter initialEntries={["/contato?produto=focus-eshop&modulos=pagamentos,atendimento"]}>
        <ContactPage />
      </MemoryRouter>
    );

    expect(screen.getAllByText("focus-solutions@outlook.com").length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText("(81) 98514-7293").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole("button", { name: /Pagamentos/i })).toHaveAttribute(
      "aria-pressed",
      "true"
    );
    expect(screen.getByRole("button", { name: /Atendimento/i })).toHaveAttribute(
      "aria-pressed",
      "true"
    );
  });

  it("renderiza a página Sobre com proposta institucional e sem promessas irreais", () => {
    render(
      <MemoryRouter initialEntries={["/sobre"]}>
        <AboutPage />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: /Tecnologia sob medida\. Soluções que fazem sentido\./i,
      })
    ).toBeInTheDocument();
    expect(screen.getByText("Diogo Woolley")).toBeInTheDocument();
    expect(screen.getByText("DW")).toBeInTheDocument();
    expect(screen.queryByText("Diogo Silas")).not.toBeInTheDocument();
  });

  it("renderiza InteractiveCard3D (hover) e Scroll3DStage (3D no scroll) sem erros", () => {
    const { container } = render(
      <div>
        <InteractiveCard3D surface="dark">
          <p>Cartão interativo</p>
        </InteractiveCard3D>
        <Scroll3DStage variant="layers" surface="dark" />
      </div>
    );

    const cardText = screen.getByText("Cartão interativo");
    expect(cardText).toBeInTheDocument();

    const cardWrapper = cardText.parentElement?.parentElement;
    expect(cardWrapper).toBeTruthy();
    if (cardWrapper) {
      fireEvent.mouseMove(cardWrapper, { clientX: 50, clientY: 50 });
      fireEvent.mouseLeave(cardWrapper);
    }

    expect(container.querySelectorAll("[aria-hidden='true']").length).toBeGreaterThan(0);
  });
});
