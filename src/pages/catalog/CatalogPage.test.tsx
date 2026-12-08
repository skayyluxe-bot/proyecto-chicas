import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { CatalogPage } from '../CatalogPage'

describe('Catálogo visual', () => {
  it('conserva el tono elegido en el enlace a los pasos detallados', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><CatalogPage /></MemoryRouter>)
    const [summary] = screen.getAllByText('Ver productos y pasos')
    const details = summary.closest('details')!
    await user.click(summary)

    const guide = within(details)
    const selector = guide.getByLabelText('Tono de piel para la guía')
    expect(guide.getAllByRole('option')).toHaveLength(5)
    expect(guide.getByText('Rubor en crema')).toBeVisible()
    expect(guide.getByText('Rosa pétalo')).toBeVisible()
    await user.selectOptions(selector, guide.getByRole('option', { name: 'Profunda' }))
    expect(guide.getByText('Rosa profundo')).toBeVisible()
    expect(guide.queryByText('Rosa pétalo')).not.toBeInTheDocument()
    expect(guide.getByText('Transparente')).toBeVisible()
    const link = guide.getByRole('link', { name: /Ver pasos detallados/ })
    expect(link).toHaveAttribute('href', '#/catalogo/maquillaje/mk-cumpleanos-natural?tono=4')
    expect(link).toHaveAttribute('target', '_blank')
  })

  it('permite comparar los cinco tonos de piel en cada maquillaje', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><CatalogPage /></MemoryRouter>)
    const controls = screen.getAllByText('Comparar tonos de piel')
    expect(controls).toHaveLength(10)
    const listName = 'Tonos de piel para Rosa de cumpleaños'
    expect(controls[0].closest('details')).not.toHaveAttribute('open')
    await user.click(controls[0])
    expect(controls[0].closest('details')).toHaveAttribute('open')
    const tones = within(screen.getByRole('list', { name: listName })).getAllByRole('listitem')
    expect(tones.map(tone => tone.textContent)).toEqual(['Clara', 'Media clara', 'Media', 'Morena', 'Profunda'])
  })

  it('muestra las 25 opciones con imágenes y permite filtrar por categoría', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><CatalogPage /></MemoryRouter>)
    expect(screen.getByRole('status')).toHaveTextContent('25 opciones')
    expect(screen.getAllByRole('img')).toHaveLength(25)
    await user.selectOptions(screen.getByLabelText('Categoría'), 'outfit')
    expect(screen.getByRole('status')).toHaveTextContent('15 opciones')
    expect(screen.getAllByRole('img')).toHaveLength(15)
    await user.selectOptions(screen.getByLabelText('Categoría'), 'makeup')
    expect(screen.getByRole('status')).toHaveTextContent('10 opciones')
    expect(screen.getAllByRole('img')).toHaveLength(10)
  }, 30000)

  it('combina categoría y búsqueda sin distinguir tildes, mayúsculas o espacios', async () => {
    const user = userEvent.setup()
    render(<MemoryRouter><CatalogPage /></MemoryRouter>)
    await user.selectOptions(screen.getByLabelText('Categoría'), 'makeup')
    await user.type(screen.getByRole('searchbox'), '  GRADUACION  ')
    expect(screen.getByRole('status')).toHaveTextContent('2 opciones')
    expect(screen.getByRole('heading', { name: 'Retrato luminoso' })).toBeVisible()
    expect(screen.getByRole('heading', { name: 'Noche de graduación' })).toBeVisible()
    await user.clear(screen.getByRole('searchbox'))
    await user.type(screen.getByRole('searchbox'), 'xyz-inexistente')
    expect(screen.getByRole('heading', { name: 'No encontramos coincidencias' })).toBeVisible()
    expect(screen.getByRole('status')).toHaveTextContent('0 opciones')
    await user.click(screen.getByRole('button', { name: 'Limpiar filtros' }))
    expect(screen.getByRole('status')).toHaveTextContent('25 opciones')
    expect(screen.getByRole('searchbox')).toHaveValue('')
  }, 30000)
})
